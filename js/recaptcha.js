var sf_captchaCallback = null;
var captchaLoaded = false;

function loadRecaptcha() {
  var body = document.getElementsByTagName('body')[0];
  var recaptchaScript = document.createElement('script');

  recaptchaScript.type = 'text/javascript';
  recaptchaScript.src = '//www.google.com/recaptcha/api.js?onload=sf_captchaCallback&render=explicit';
  body.appendChild(recaptchaScript);
}

(function ($) {
  $(document).ready(function () {
    if ($('div[data-isDesignMode="true"]').length === 0) {
      $('form input, form textarea').each(function () {
        $(this).one('focus', function () {
          if (captchaLoaded) {
            return;
          }

          captchaLoaded = true;
          loadRecaptcha();
        });
      });

      // When the page is reloaded and there are values in the inputs the user can just click submit 
      $('form input[type="text"]').each(function () {
        if (captchaLoaded) {
          return;
        }

        if ($(this).val()) {
          loadRecaptcha();
          captchaLoaded = true;
          return;
        }
      })
    }
  });

  var initRecaptcha = function (_, element) {
    var options = {};
    for (var i = 0; i < element.attributes.length; i++) {
      if (element.attributes[i].name.indexOf('data-') > -1 && element.attributes[i].name.indexOf('data-sf-') < 0) {
        var name = element.attributes[i].name.substring(5, element.attributes[i].name.length);
        options[name] = element.attributes[i].value;
      }
    }

    $(element).attr('data-sf-role', null);
    var widgetId = grecaptcha.render(element, options);

    var $parentForm = $(element).closest('form');
    const $formSubmit = $parentForm.find(':submit');

    $formSubmit.on('click', function (event) {
      // We have to submit reCaptcha only after all of the html5 validation is valid
      var isFormValid = $parentForm[0].checkValidity();
      if (isFormValid) {
        event.preventDefault()
        grecaptcha.execute(widgetId);
      }
    })
  };

  sf_captchaCallback = function () {
    $('[data-sf-role="recaptcha-field"]').each(initRecaptcha);
  };
}(jQuery));