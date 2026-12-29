import { Page, Locator } from "@playwright/test";
import { RecipeCategory } from "../types/enums";

export class AddRecipePage {
  readonly page: Page;
  readonly photoInput: Locator;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly timeInput: Locator;
  readonly caloriesInput: Locator;
  readonly categoryDropdown: Locator;
  readonly ingredientDropdown: Locator;
  readonly ingredientAmountInput: Locator;
  readonly addIngredientButton: Locator;
  readonly ingredientRows: Locator;
  readonly instructionsInput: Locator;
  readonly publishButton: Locator;
  readonly errorMessages: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    this.page = page;

    this.photoInput = page.locator("#photoInput");

    this.titleInput = page.getByTestId("recipe-title-input"); // назва рецепта
    this.descriptionInput = page.getByTestId("recipe-description-input"); // опис рецепта
    this.timeInput = page.getByTestId("cooking-time-input"); // час приготування
    this.caloriesInput = page.getByTestId("calories-input"); // калорійність

    this.categoryDropdown = page.getByTestId("category-dropdown"); // react-select: data-testid на елементі-обгортці, не на самому контролі
    this.ingredientDropdown = page.getByTestId("ingredients-dropdown"); // react-select: той самий нюанс

    this.ingredientAmountInput = page.getByTestId("ingredients-amount-input"); // кількість інгредієнта

    this.addIngredientButton = page.getByRole("button", {
      name: "Add new Ingredient",
      exact: true,
    });
    this.ingredientRows = page.locator("table tbody tr");

    this.instructionsInput = page.getByTestId("instructions-input"); // інструкції приготування
    this.publishButton = page.getByRole("button", {
      name: "Publish Recipe",
      exact: true,
    });

    this.errorMessages = page.getByTestId("error-message"); // помилки валідації, кілька елементів одразу
    this.successToast = page.getByText("Recipe created successfully!");
  }

  async open(): Promise<void> {
    await this.page.goto("/add-recipe");
  }

  async uploadPhoto(filePath: string): Promise<void> {
    await this.photoInput.setInputFiles(filePath);
  }

  async fillTitle(title: string): Promise<void> {
    await this.titleInput.fill(title);
  }

  async fillDescription(description: string): Promise<void> {
    await this.descriptionInput.fill(description);
  }

  async fillTime(time: string): Promise<void> {
    await this.timeInput.fill(time);
  }

  async fillCalories(calories: string): Promise<void> {
    await this.caloriesInput.fill(calories);
  }

  async selectCategory(categoryName: RecipeCategory): Promise<void> {
    await this.categoryDropdown.click();
    await this.page
      .getByRole("option", { name: categoryName, exact: true })
      .click();
  }

  async addIngredient(ingredientName: string, amount: string): Promise<void> {
    await this.ingredientDropdown.click();
    await this.page
      .getByRole("option", { name: ingredientName, exact: true })
      .click();
    await this.ingredientAmountInput.fill(amount);
    await this.addIngredientButton.click();
  }

  async removeIngredient(index: number): Promise<void> {
    await this.ingredientRows.nth(index).locator("button").click();
  }

  async fillInstructions(instructions: string): Promise<void> {
    await this.instructionsInput.fill(instructions);
  }

  async submit(): Promise<void> {
    await this.publishButton.click();
  }

  getErrorMessagesTexts(): Promise<string[]> {
    return this.errorMessages.allTextContents();
  }
}
