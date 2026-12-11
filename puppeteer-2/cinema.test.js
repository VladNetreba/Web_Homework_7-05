const { selectDay, selectSeance, bookSeats } = require("./lib/commands.js");

let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.setDefaultNavigationTimeout(0);
});

afterEach(async () => {
  await page.close();
});

describe("Cinema tests", () => {
   beforeEach(async () => {
    await page.goto("https://qamid.tmweb.ru/client/index.php");

    await selectDay(page);
    await selectSeance(page, "Need for Speed", "20:00");

    expect(page.url()).toBe("https://qamid.tmweb.ru/client/hall.php");
  });

  test("Бронирование одного обычного места", async () => {
    await page.waitForSelector(".buying-scheme__chair_standart");

    const seat = await page.$(".buying-scheme__chair_standart");
    await seat.click();

    const selectedSeat = await page.$(
      ".buying-scheme__chair_standart.buying-scheme__chair_selected"
    );

    expect(selectedSeat).not.toBeNull();

    await bookSeats(page);

    expect(page.url()).toBe("https://qamid.tmweb.ru/client/payment.php");

    await page.waitForSelector(".acceptin-button");
    const confirmationButton = await page.$(".acceptin-button");

      expect(confirmationButton).not.toBeNull();
  });

  test("Бронирование двух обычных мест", async () => {
    await page.waitForSelector(".buying-scheme__chair_standart");

    const seats = await page.$$(".buying-scheme__chair_standart");

    await seats[0].click();
    await seats[1].click();

    const selectedSeats = await page.$$(
      ".buying-scheme__chair_standart.buying-scheme__chair_selected"
    );

    expect(selectedSeats.length).toBe(2);

    await bookSeats(page);

    expect(page.url()).toBe("https://qamid.tmweb.ru/client/payment.php");

    await page.waitForSelector(".acceptin-button");
    const confirmationButton = await page.$(".acceptin-button");

    expect(confirmationButton).not.toBeNull();
  });

  test("Попытка бронирования без выбора места", async () => {
    await page.waitForSelector(".acceptin-button");

    const isDisabled = await page.$eval(
      ".acceptin-button",
      button => button.disabled
    );

    expect(isDisabled).toBe(true);
  });
  
});
