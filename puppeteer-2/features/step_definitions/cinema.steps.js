const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;

const { Given, When, Then, Before, After } = require("cucumber");

const { selectDay, selectSeance, bookSeats } = require("../../lib/commands.js");

Before(async function () {
  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 50
  });

  const page = await browser.newPage();

  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("user is on the cinema website", async function () {
  await this.page.goto("https://qamid.tmweb.ru/client/index.php");
});

Given("user selects a day", async function () {
  await selectDay(this.page);
});

Given(
  "user selects movie {string} and session {string}",
  async function (movie, time) {
    await selectSeance(this.page, movie, time);
  }
);

When("user selects {int} standard seat(s)", async function (count) {
  await this.page.waitForSelector(".buying-scheme__chair_standart");

  const seats = await this.page.$$(".buying-scheme__chair_standart");

  for (let i = 0; i < count; i++) {
    await seats[i].click();
  }

  const selectedSeats = await this.page.$$(
    ".buying-scheme__chair_standart.buying-scheme__chair_selected"
  );

  expect(selectedSeats.length).to.equal(count);
});

When("user books selected seats", async function () {
  await bookSeats(this.page);
});

Then("user sees the booking confirmation page", async function () {
  expect(this.page.url()).to.equal(
    "https://qamid.tmweb.ru/client/payment.php"
  );

  await this.page.waitForSelector(".acceptin-button");

  const confirmationButton = await this.page.$(".acceptin-button");

  expect(confirmationButton).not.to.be.null;
});

Then("booking button is disabled", async function () {
  await this.page.waitForSelector(".acceptin-button");

  const isDisabled = await this.page.$eval(
    ".acceptin-button",
    button => button.disabled
  );

  expect(isDisabled).to.equal(true);
});