import { test } from '@playwright/test';

const testEmails = [
  'user@example.com',
  'usermail.com',
  'user@',
  '',
  'testeruser@gmail.com'
];


test('тестові дані для перевірки логіну', async () => {
  console.log('масив до мутації');
  console.log(testEmails);

  testEmails.push('another@example.com');
  console.log('масив після мутації');
  console.log(testEmails);

let checksPassed = 0; // Використовуємо let, а не const, оскільки значення лічильника буде змінюватися
console.log(checksPassed);
});


test('перевірка кількості знайдених рецептів', async () => {
  const recipesFoundText = '12'; // імітація значення, зчитаного зі сторінки
  const recipesFound = Number(recipesFoundText);

  if (recipesFound === 0) {
    console.log('Результатів не знайдено');
  } else if (recipesFound === 12) {
    console.log('Знайдено очікувану кількість');
  } else {
    console.log(`Знайдено іншу кількість: ${recipesFound}`);
  }

  const recipeAuthor = null;
  const authorName = recipeAuthor || 'Автор невідомий';

  console.log(authorName);

});


test('перебір email через continue і break', async () => {
  let checksPassed = 0;

  testEmails.push('another@example.com');

  for (const email of testEmails) {

    if (!email) {
      console.log('Пропущено порожній email');
      continue;
    }

    if (email === 'another@example.com') {
      console.log('Знайдено another@example.com. Завершення циклу.');
      break;
    }

    checksPassed++;
    console.log(`Перевіряємо email: ${email}`);
  }

  console.log(`Кількість перевірених email: ${checksPassed}`);
});


test('зменшення часу приготування через цикли', async () => {
  let cookingTime = 90;

  console.log('while');

  while (cookingTime >= 30) {
    console.log(`Час приготування: ${cookingTime} хв`);
    cookingTime -= 10;
  }

  console.log(`Час приготування: ${cookingTime} хв`);

  let cookingTimeDoWhile = 90;

  console.log('do while');

  do {
    console.log(`Час приготування: ${cookingTimeDoWhile} хв`);
    cookingTimeDoWhile -= 10;
  } while (cookingTimeDoWhile >= 30);

  console.log(`Час приготування: ${cookingTimeDoWhile} хв`);

  // При старті з 90хв обидва цикли завершуються на 20,
  // але при старті з 20хв while залишить 20, бо спочатку перевіряє умову, 
  // а do...while зменшить до 10, бо спочатку виконує код, а потім перевіряє умову
});