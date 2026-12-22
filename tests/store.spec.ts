import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { products } from "../src/data/catalog";
const routes = [
  "/",
  "/catalogo",
  "/marcas",
  "/categorias",
  "/novidades",
  "/ofertas",
  "/pesquisa?q=aveia",
  "/conta",
  "/sacola",
  "/checkout",
  "/sobre",
  "/atendimento",
  "/politicas",
  "/produto/nivelazione-pes",
  "/pagina-inexistente",
];
test("rotas, links internos, assets, layout e screenshots", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const broken: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400) broken.push(`${r.status()} ${r.url()}`);
  });
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      route,
    ).toBeTruthy();
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")!)))
      links.add(href);
    if (
      [
        "/",
        "/catalogo",
        "/produto/nivelazione-pes",
        "/marcas",
        "/sacola",
      ].includes(route)
    ) {
      await page.screenshot({
        path: `docs/screenshots/${info.project.name}-${route === "/" ? "inicio" : route.split("/").filter(Boolean).join("-")}.png`,
        fullPage: true,
      });
    }
  }
  for (const href of links) {
    const path = href.split("?")[0];
    expect(
      routes.includes(path) ||
        products.some((p) => path === `/produto/${p.id}`),
      href,
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
  expect(broken).toEqual([]);
});
test("menu, teclado e logotipo", async ({ page }, info) => {
  await page.goto("/");
  const logo = page.getByRole("link", { name: "Bemo — início" });
  const before = await logo.boundingBox();
  await logo.hover();
  await page.waitForTimeout(500);
  const after = await logo.boundingBox();
  expect(after?.width).toBe(before?.width);
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await dialog.evaluate((el) => el.contains(document.activeElement)),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await dialog.getByRole("link", { name: "Nossas marcas" }).click();
  await expect(page).toHaveURL(/marcas/);
  await expect(dialog).not.toBeVisible();
  if (info.project.name === "mobile")
    await expect(logo.locator(".logo-reveal")).toHaveCSS("opacity", "1");
});
test("pesquisa, filtros, ordenação e estado vazio", async ({ page }, info) => {
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Pesquisar produtos", exact: true })
    .fill("aveia");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card")).toContainText("Babaria");
  await page
    .getByRole("textbox", { name: "Pesquisar no catálogo" })
    .fill("zzzzzz");
  await expect(page.getByText("Nenhum produto por aqui, ainda.")).toBeVisible();
  await page.getByRole("button", { name: "Ver todos os produtos" }).click();
  await expect(page.locator(".product-card")).toHaveCount(6);
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: /Filtros/ }).click();
  await page.getByRole("radio", { name: "Babaria", exact: true }).click();
  await expect(
    page.getByRole("radio", { name: "Babaria", exact: true }),
  ).toBeChecked();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Limpar todos os filtros" }).click();
  await page
    .getByRole("combobox", { name: "Filtrar por preço máximo" })
    .selectOption("40");
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByRole("button", { name: "Limpar todos os filtros" }).click();
  await page
    .getByRole("combobox", { name: "Ordenar por" })
    .selectOption("maior");
  await expect(page.locator(".product-card").first()).toContainText("R$ 69,90");
  await page.goto("/catalogo?necessidade=Ronco");
  await expect(page.getByText("Nenhum produto por aqui, ainda.")).toBeVisible();
  for (const [country, count] of [
    ["Espanha", 2],
    ["Itália", 1],
    ["Polônia", 3],
  ] as const) {
    await page.goto(`/catalogo?q=${encodeURIComponent(country)}`);
    await expect(page.locator(".product-card")).toHaveCount(count);
  }
});
test("sacola persistente, quantidades, subtotal e checkout", async ({
  page,
}, info) => {
  await page.goto("/produto/babaria-avena");
  await page
    .getByRole("button", { name: "Adicionar à sacola demonstrativa" })
    .click();
  await expect(page.getByRole("status")).toContainText("adicionado");
  await page.goto("/sacola");
  await expect(page.locator(".bag-item")).toHaveCount(1);
  await expect(page.locator(".order-summary")).toContainText("R$ 39,90");
  await page.getByRole("button", { name: /Aumentar quantidade/ }).click();
  await expect(page.locator(".order-summary")).toContainText("R$ 79,80");
  await page.reload();
  await expect(page.locator(".quantity output")).toHaveText("2");
  await page.getByRole("button", { name: /Diminuir quantidade/ }).click();
  await expect(page.locator(".order-summary")).toContainText("R$ 39,90");
  await page.screenshot({
    path: `docs/screenshots/${info.project.name}-sacola-preenchida.png`,
    fullPage: true,
  });
  await page.getByRole("link", { name: "Simular checkout" }).click();
  await expect(page.locator("input")).toHaveCount(1);
  await page.getByRole("button", { name: "Concluir simulação" }).click();
  await expect(
    page.getByRole("heading", { name: "Simulação concluída." }),
  ).toBeVisible();
  await page.goto("/sacola");
  await page.getByRole("button", { name: /Remover/ }).click();
  await expect(
    page.getByRole("heading", {
      name: "Sua sacola espera por novas descobertas.",
    }),
  ).toBeVisible();
});
test("acessibilidade automatizada nas páginas e menu", async ({ page }) => {
  for (const route of [
    "/",
    "/catalogo",
    "/produto/nivelazione-pes",
    "/sacola",
    "/checkout",
    "/marcas",
    "/categorias",
    "/conta",
    "/atendimento",
  ]) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      route,
    ).toEqual([]);
  }
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("sacola inválida e produto inexistente", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem("bemo-bag", '{"invalid":true}'),
  );
  await page.reload();
  await page.goto("/sacola");
  await expect(
    page.getByText("Sua sacola espera por novas descobertas."),
  ).toBeVisible();
  await page.goto("/produto/inexistente");
  await expect(
    page.getByRole("heading", { name: "Esse cuidado não está aqui." }),
  ).toBeVisible();
});

test("fotografias reais, galeria e recuperação de falha", async ({ page }) => {
  await page.goto("/catalogo");
  const photos = page.locator(".product-card .product-visual img");
  await expect(photos).toHaveCount(6);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        photo.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
    const inside = await photo.evaluate((img) => {
      const a = img.getBoundingClientRect(),
        b = img.parentElement!.getBoundingClientRect();
      return a.width <= b.width + 1 && a.height <= b.height + 1;
    });
    expect(inside).toBeTruthy();
  }
  await page.goto("/produto/babaria-avena");
  await page.getByRole("button", { name: "Ver fotografia 2" }).click();
  await expect(
    page.getByRole("button", { name: "Ver fotografia 2" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".gallery .product-visual img")).toHaveAttribute(
    "src",
    /babaria-avena-back/,
  );
  await page.route("**/images/nivelazione-pes*.webp", (route) => route.abort());
  await page.goto("/produto/nivelazione-pes");
  await expect(page.locator(".gallery .photo-pending")).toContainText(
    "indisponível",
  );
});
