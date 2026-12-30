const { defineConfig } = require('cypress');
const fs = require('fs');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 8000,
    retries: { runMode: 1, openMode: 0 },
    setupNodeEvents(on, config) {
      on('task', {
        // Returns the PDF files in the downloads folder with their size and header
        findPdfs(dir) {
          if (!fs.existsSync(dir)) return [];
          return fs.readdirSync(dir)
            .filter((f) => /^swag-labs-order-.*\.pdf$/.test(f))
            .map((f) => {
              const data = fs.readFileSync(`${dir}/${f}`);
              return { name: f, size: data.length, header: data.subarray(0, 4).toString() };
            });
        },
      });
      return config;
    },
  },
});
