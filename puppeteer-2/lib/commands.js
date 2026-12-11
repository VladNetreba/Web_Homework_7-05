module.exports = {
  // Выбор дня
  selectDay: async function (page) {
    await page.click(".page-nav__day:not(.page-nav__day_today)");
  },

  // Выбор фильма и времени сеанса
  selectSeance: async function (page, movie, time) {
    const [seance] = await page.$x(
      `//section[contains(@class, "movie")][.//h2[contains(@class, "movie__title") and contains(., "${movie}")]]//a[contains(@class, "movie-seances__time") and normalize-space(.)="${time}"]`
    );

    if (!seance) {
      throw new Error(`Seance not found: ${movie}, ${time}`);
    }

    await seance.click();

    await page.waitForFunction(
      () => window.location.href === "https://qamid.tmweb.ru/client/hall.php"
    );
  },

  // Бронирование выбранных мест и переход на страницу оплаты
  bookSeats: async function (page) {
    await page.waitForSelector(".acceptin-button");
    await page.click(".acceptin-button");

    await page.waitForFunction(
      () => window.location.href === "https://qamid.tmweb.ru/client/payment.php"
    );
  },
};
