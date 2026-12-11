import { test } from "node:test";
import assert from "node:assert";
import { crearSaludo } from "../public/app.js";

test("Debe crear un mensaje de bienvenida", () => {
    const resultado = crearSaludo("Ruby");

    assert.strictEqual(
        resultado,
        "¡Hola, Ruby! Bienvenido a DevOps Academy."
    );
});