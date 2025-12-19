const { defineConfig } = require("cypress");

const BASE_URL =
  process.env.MOODLE_BASEURL ||
  process.env.CYPRESS_MOODLE_BASEURL ||
  "https://sandbox.moodledemo.net"; // fallback (official Moodle Sandbox)

module.exports = defineConfig({
  e2e: {
    baseUrl: BASE_URL,
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 60000,
    video: false,
    screenshotOnRunFailure: true,
    env: {
      MOODLE_USER:
        process.env.MOODLE_USER ||
        process.env.CYPRESS_MOODLE_USER ||
        "admin", // fallback for official sandbox
      MOODLE_PASS:
        process.env.MOODLE_PASS ||
        process.env.CYPRESS_MOODLE_PASS ||
        "sandbox24", // fallback for official sandbox
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
