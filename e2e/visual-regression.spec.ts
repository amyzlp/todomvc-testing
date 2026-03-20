import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/TodoPage';

test.describe('Visual Regression Tests', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('empty state screenshot', async ({ page }) => {
    await expect(page.locator('.todoapp')).toHaveScreenshot('empty-state.png');
  });

  test('with todos screenshot', async ({ page }) => {
    await todoPage.addTodos(['Learn Vitest', 'Learn Playwright', 'Write E2E Tests']);
    await todoPage.toggleTodo(1);
    await expect(page.locator('.todoapp')).toHaveScreenshot('with-todos.png');
  });

  test('editing mode screenshot', async ({ page }) => {
    await todoPage.addTodo('Edit me');
    await page.locator('.todo-list li label').dblclick();
    await expect(page.locator('.todoapp')).toHaveScreenshot('editing-mode.png');
  });

  test('all completed screenshot', async ({ page }) => {
    await todoPage.addTodos(['Todo 1', 'Todo 2']);
    await todoPage.toggleAll.click();
    await expect(page.locator('.todoapp')).toHaveScreenshot('all-completed.png');
  });
});
