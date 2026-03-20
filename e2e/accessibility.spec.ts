import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { TodoPage } from './pages/TodoPage';

test.describe('Accessibility Tests', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('empty state should have no accessibility violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('with todos should have no accessibility violations', async ({ page }) => {
    await todoPage.addTodos(['Todo 1', 'Todo 2', 'Todo 3']);
    await todoPage.toggleTodo(1);

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('editing mode should have no accessibility violations', async ({ page }) => {
    await todoPage.addTodo('Edit me');
    await page.locator('.todo-list li label').dblclick();

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('filtered view should have no accessibility violations', async ({ page }) => {
    await todoPage.addTodos(['Active', 'Completed']);
    await todoPage.toggleTodo(1);
    await todoPage.filterActive.click();

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
