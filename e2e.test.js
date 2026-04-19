const puppeteer = require('puppeteer')
const path = require('path')

jest.setTimeout(20000)

describe('Local HTML UI tests', () => {
  let browser
  let page

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 50
    })

    page = await browser.newPage()

    const filePath = 'file://' + path.resolve(__dirname, 'index.html')
    await page.goto(filePath)
  })

  afterAll(async () => {
    await browser.close()
  })

  // =========================
  // SCENARIO 1
  // =========================
  test('Successful login', async () => {
    await page.type('#username', 'admin')
    await page.type('#password', '1234')
    await page.click('#loginBtn')

    await page.waitForSelector('#message')
    const text = await page.$eval('#message', el => el.innerText)

    expect(text).toBe('Success')
  })

  // =========================
  // SCENARIO 2
  // =========================
  test('Invalid login', async () => {
    await page.reload()

    await page.type('#username', 'wrong')
    await page.type('#password', 'wrong')
    await page.click('#loginBtn')

    await page.waitForSelector('#message')
    const text = await page.$eval('#message', el => el.innerText)

    expect(text).toBe('Error')
  })

  // =========================
  // SCENARIO 3
  // =========================
  test('UI elements exist', async () => {
    const username = await page.$('#username')
    const password = await page.$('#password')
    const button = await page.$('#loginBtn')

    expect(username).not.toBeNull()
    expect(password).not.toBeNull()
    expect(button).not.toBeNull()
  })
})