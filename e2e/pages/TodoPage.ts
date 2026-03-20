import { type Page, type Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly toggleAll: Locator;
  readonly clearCompletedButton: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
    this.toggleAll = page.locator('label[for="toggle-all"]');
    this.clearCompletedButton = page.locator('.clear-completed');
    this.filterAll = page.locator('.filters a', { hasText: 'All' });
    this.filterActive = page.locator('.filters a', { hasText: 'Active' });
    this.filterCompleted = page.locator('.filters a', { hasText: 'Completed' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async addTodo(title: string) {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(titles: string[]) {
    for (const title of titles) {
      await this.addTodo(title);
    }
  }

  async toggleTodo(index: number) {
    await this.todoItems.nth(index).locator('.toggle').click();
  }

  async deleteTodo(index: number) {
    const item = this.todoItems.nth(index);
    await item.hover();
    await item.locator('.destroy').click();
  }

  async editTodo(index: number, newTitle: string) {
    const item = this.todoItems.nth(index);
    await item.locator('label').dblclick();
    const editInput = item.locator('.edit');
    await editInput.fill(newTitle);
    await editInput.press('Enter');
  }

  async expectTodoCount(count: number) {
    await expect(this.todoItems).toHaveCount(count);
  }

  async expectTodoText(index: number, text: string) {
    await expect(this.todoItems.nth(index).locator('label')).toHaveText(text);
  }

  async expectTodoCompleted(index: number, completed: boolean) {
    if (completed) {
      await expect(this.todoItems.nth(index)).toHaveClass(/completed/);
    } else {
      await expect(this.todoItems.nth(index)).not.toHaveClass(/completed/);
    }
  }

  async expectActiveCount(count: number) {
    const text = count === 1 ? '1 item left' : `${count} items left`;
    await expect(this.todoCount).toContainText(text);
  }
}
