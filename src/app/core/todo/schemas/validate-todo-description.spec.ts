import { validateTodoDescription } from "./validate-todo-description";

describe("validateTodoDescription", () => {
  test("returns errors when the description lenght is 3 characters or fewer", () => {
    const description = "abc";
    const result = validateTodoDescription(description);

    expect(result.errors).toStrictEqual([
      "Descrição precisa ter mais de 3 caracteres",
    ]);
    expect(result.success).toBe(false);
  });

  test('retuns success when the description lenght is greater than 3 characters', ()=> {
    const description = 'Valid description'
    const result = validateTodoDescription(description)

    expect(result.errors).toStrictEqual([])
    expect(result.success).toBe(true)
  })
});
