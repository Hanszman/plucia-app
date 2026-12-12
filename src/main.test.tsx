import { act, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("monta a entrada React do projeto", async () => {
  document.body.innerHTML = '<div id="root"></div>';

  await act(async () => {
    await import("./main");
  });

  expect(
    screen.getByRole("heading", { name: "P’Lúcia Artesanatos" }),
  ).toBeTruthy();
});
