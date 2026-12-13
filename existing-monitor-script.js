var assert = require('assert');
const oneMonthAccessButton = $driver.By.xpath('//button[normalize-space()=\'1 month\']');
const getLeapspaceButton = $driver.By.xpath('//button[normalize-space()=\'Get LeapSpace\']');
const continueCheckoutButton = $driver.By.css("button.action.primary.x-large.checkout");
const acceptCookies = $driver.By.id("onetrust-accept-btn-handler");
const idPlusemailField = $driver.By.id('bdd-email');
const idPluspassword = $driver.By.id('bdd-password');
const idPlusContinueButton = $driver.By.id('bdd-elsPrimaryBtn');
const continueToCheckout = $driver.By.css('button.action.primary.large.billing-save');
const continueCheckoutPayment = $driver.By.css('button.action.primary.large.checkout.review-save');
const acceptTermsAgreement = $driver.By.xpath('(//*[@class="checkout-agreement field choice required"])[1]');
const confirmButton = $driver.By.id('btnconfirm');
const billingAddressCity = $driver.By.css('div[name="billingAddressshared.city"] input[name="city"]');
const billingAddressState =$driver.By.css('div[name="billingAddressshared.region_id"] select[name="region_id"]');
const billingAddressStreet = $driver.By.css('div[name="billingAddressshared.street.0"] input[name="street[0]"]');
const billingAddressZipCode =$driver.By.css('div[name="billingAddressshared.postcode"] input[name="postcode"]');
const cookieSettingsLink = $driver.By.id('ot-sdk-btn');
const confirmChoiceButton = $driver.By.css('save-preference-btn-handler onetrust-close-btn-handler');
const chooseYourPlan = $driver.By.css('a.pagebuilder-button-primary');
const ecaptureSection =$driver.By.css('iframe[data-role="ecapture-payment-iframe"]');
const continueToCheckoutAfterTermsAndConditions = $driver.By.css( 'button[data-aa-name="Continue to checkout"][data-role="review-save"]');

function waitForLoader(timeoutMs) {
  const loader = $driver.By.css('div.loading-mask[data-role="loader"]');

  return $browser.wait(function () {
    return $browser.findElements(loader).then(function (els) {
      if (els.length === 0) {
        return true;
      }

      return els[0].isDisplayed().then(function (displayed) {
        return !displayed;
      }).catch(function () {
        // Loader was replaced while the page was updating.
        // Re-check it on the next poll.
        return false;
      });
    });
  }, timeoutMs || 30000);
}

$browser.get('https://researcher.elsevier.com/cny').then(function () {
    return $browser.addHeader("User-Agent", "ERHS-test-automation-NR");
}).then(function () {
    return $browser.executeScript("return navigator.userAgent;");
})
  .then(function (userAgent) {
    console.log(userAgent);
    return $browser.waitForAndFindElement($driver.By.id('onetrust-accept-btn-handler'), 40000)
})
  .then(function () {
    return $browser.wait($driver.until.elementIsEnabled($browser.findElement($driver.By.id('onetrust-accept-btn-handler'))), 30000)
})
  .then(function (acceptCookies) {
    return acceptCookies.click();
  })
.then(function () {
  return $browser.waitForAndFindElement(chooseYourPlan, 2000);
})
  .then(function (chooseYourPlan) {
    return chooseYourPlan.click();
  })
.then(function () {
  return $browser.waitForAndFindElement(oneMonthAccessButton,1000);
})
.then(function (oneMonthAccessButton) {
  return oneMonthAccessButton.click();
})
.then(function(){
  return $browser.waitForAndFindElement(getLeapspaceButton,2000);
})
  .then(function (getLeapspaceButton){
   return getLeapspaceButton.click();
})
.then (function () {
    return $browser.getCurrentUrl();
  })
  .then(function (url) {
    assert.ok(url.indexOf("/cart") !== -1, "Not navigated to cart page!");
    return;
  })
 .then(function(){
  return $browser.waitForAndFindElement(continueCheckoutButton,1000);
})
.then(function (continueCheckoutButton){
   return continueCheckoutButton.click();
})
 .then(function(){
   return $browser.waitForAndFindElement(acceptCookies,1000);
 })
.then(function(acceptCookies){
  return acceptCookies.click();
}).then(function () {
    return new Promise(resolve => setTimeout(resolve, 5000));
})
.then(function () {
    return $browser.waitForAndFindElement(idPlusemailField, 20000);
  })
  .then(function (enterEmail) {
    return enterEmail.sendKeys("test.elsevier.b2b.ecom+newrelicd2rcnyOnemonth@gmail.com");
  })
  .then(function () {
    return $browser.waitForAndFindElement(idPlusContinueButton, 1000);
  })
  .then(function (idPlusContinueButton) {
    return idPlusContinueButton.click();
})
   .then(function () {
    return $browser.waitForAndFindElement(idPluspassword, 1000);
  })
  .then(function (enterPassword) {
    return enterPassword.sendKeys("Spoon!23");
  })
   .then(function () {
    return $browser.waitForAndFindElement(idPlusContinueButton,1000);
  })
  .then(function (idPlusContinueButton) {
    return idPlusContinueButton.click();
}).then(function () {
    return $browser.sleep(5000); 
})
  .then(function () {
    return $browser.findElements($driver.By.xpath("//button[@id=\'bdd-elsPrimaryBtn\']"));
}).then(function (signInButton) {
    if (signInButton.length > 0) {
        return signInButton[0].isDisplayed().then(function (isDisplayed) {
            if (isDisplayed) {
                console.log("Sign In button is still displayed. Clicking again."); 
                return signInButton[0].click();
            }
        });
    } 
  })
 .then(function (){
    return $browser.waitForAndFindElement(continueCheckoutButton,20000).click();
  })
  .then(function () {
    return $browser.waitForAndFindElement(
  $driver.By.css('div[name="billingAddressshared.country_id"] [name="country_id"]'),
  30000
);
  })
  .then(function () {
    return $browser.executeScript(function () {
      const select = document.querySelector('div[name="billingAddressshared.country_id"] select[name="country_id"]');
      if (!select) return console.log("Country dropdown not found");

      for (const option of select.options) {
        if (option.text.trim() === "China") {
          select.value = option.value;
          break;
        }
      }
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  })
.then(function () {
    return $browser.waitForAndFindElement(billingAddressCity, 20000);
  })
  .then(function (billingAddressCity) {
    return billingAddressCity.sendKeys("Tokyo");
  })
  .then(function () {
    return $browser.waitForAndFindElement(billingAddressZipCode, 20000);
  })
  .then(function (billingAddressZipCode) {
    return billingAddressZipCode.sendKeys("31044");
  })
  .then(function () {
    return $browser.waitForAndFindElement(billingAddressStreet, 20000);
  })
  .then(function (billingAddressStreet) {
    return billingAddressStreet.sendKeys("Shangai");
  })
  .then(function(){
  return $browser.waitForAndFindElement(continueToCheckout,1000);
})
.then(function (continueToCheckout){
   return continueToCheckout.click();
})
  .then(() => waitForLoader(20000))
.then( function (){
  return $browser.waitForAndFindElement(acceptTermsAgreement,20000);
})
  .then(function(acceptTermsAgreement){
    return acceptTermsAgreement.click();
  })
.then(function () {
  return waitForLoader(30000);
})
.then(function (){
   return $browser.waitForAndFindElement(continueToCheckoutAfterTermsAndConditions,10000);
  })
.then(function(continueToCheckoutAfterTermsAndConditions){
  return continueToCheckoutAfterTermsAndConditions.click();
})
.then(function () {
  console.log("Continue to checkout clicked");
  return $browser.wait(function () {
    return $browser.getCurrentUrl().then(function (url) {
      console.log("Current URL:", url);
      return url.indexOf("/Pay/PaymentConfirm/") !== -1;
    });
  }, 30000);
})