import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/TodoPage';

test.describe('TodoMVC CRUD Operations', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should display empty state', async () => {
    await expect(todoPage.newTodoInput).toBeVisible();
    await expect(todoPage.newTodoInput).toHaveAttribute('placeholder', 'What needs to be done?');
    await todoPage.expectTodoCount(0);
  });

  test('should add a new todo', async () => {
    await todoPage.addTodo('Learn Playwright');
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Learn Playwright');
    await todoPage.expectActiveCount(1);
  });

  test('should add multiple todos', async () => {
    await todoPage.addTodos(['Todo 1', 'Todo 2', 'Todo 3']);
    await todoPage.expectTodoCount(3);
    await todoPage.expectActiveCount(3);
  });

  test('should not add empty todo', async ({ page }) => {
    await todoPage.newTodoInput.fill('');
    await todoPage.newTodoInput.press('Enter');
    await todoPage.expectTodoCount(0);
  });

  test('should toggle a todo', async () => {
    await todoPage.addTodo('Toggle me');
    await todoPage.toggleTodo(0);
    await todoPage.expectTodoCompleted(0, true);
    await todoPage.expectActiveCount(0);

    await todoPage.toggleTodo(0);
    await todoPage.expectTodoCompleted(0, false);
    await todoPage.expectActiveCount(1);
  });

  test('should delete a todo', async () => {
    await todoPage.addTodos(['Keep', 'Delete me']);
    await todoPage.deleteTodo(1);
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Keep');
  });

  test('should edit a todo by double clicking', async () => {
    await todoPage.addTodo('Original text');
    await todoPage.editTodo(0, 'Edited text');
    await todoPage.expectTodoText(0, 'Edited text');
  });

  test('should toggle all todos', async () => {
    await todoPage.addTodos(['Todo 1', 'Todo 2', 'Todo 3']);

    await todoPage.toggleAll.click();
    await todoPage.expectTodoCompleted(0, true);
    await todoPage.expectTodoCompleted(1, true);
    await todoPage.expectTodoCompleted(2, true);
    await todoPage.expectActiveCount(0);

    await todoPage.toggleAll.click();
    await todoPage.expectTodoCompleted(0, false);
    await todoPage.expectTodoCompleted(1, false);
    await todoPage.expectTodoCompleted(2, false);
  });

  test('should clear completed todos', async () => {
    await todoPage.addTodos(['Active', 'Completed']);
    await todoPage.toggleTodo(1);
    await todoPage.clearCompletedButton.click();
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Active');
  });
});

test.describe('TodoMVC Filtering', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addTodos(['Active 1', 'Completed 1', 'Active 2']);
    await todoPage.toggleTodo(1);
  });

  test('should filter active todos', async () => {
    await todoPage.filterActive.click();
    await todoPage.expectTodoCount(2);
    await todoPage.expectTodoText(0, 'Active 1');
    await todoPage.expectTodoText(1, 'Active 2');
  });

  test('should filter completed todos', async () => {
    await todoPage.filterCompleted.click();
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Completed 1');
  });

  test('should show all todos', async () => {
    await todoPage.filterActive.click();
    await todoPage.filterAll.click();
    await todoPage.expectTodoCount(3);
  });

  test('should highlight active filter', async () => {
    await todoPage.filterActive.click();
    await expect(todoPage.filterActive).toHaveClass('selected');
    await expect(todoPage.filterAll).not.toHaveClass('selected');
  });
});
