
resource "newrelic_synthetics_script_monitor" "d2r_onemonth_checkout" {
  account_id = 2040931

  name   = "dbs-regionalecom-d2r-leapspace-onemonth-plan-checkout-CUJ"
  type   = "SCRIPT_BROWSER"
  status = "DISABLED"

  period = "EVERY_15_MINUTES"

  locations_public = [
    "US_EAST_2",
    "US_WEST_1",
    "EU_CENTRAL_1",
    "EU_WEST_2",
    "EU_WEST_3"
  ]

  script = file("${path.module}/existing-monitor-script.js")

  script_language      = "JAVASCRIPT"
  runtime_type         = "CHROME_BROWSER"
  runtime_type_version = "LATEST"

  browsers = ["FIREFOX"]
  devices  = ["DESKTOP"]

  enable_screenshot_on_failure_and_script = true
}
