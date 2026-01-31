;(function ($) {
    if (typeof window.FormData === 'undefined')
        return;

    $(function () {
        var selectors = {
            formContainer: '[data-sf-role="form-container"]',
            nextButton: '[data-sf-btn-role="next"]',
            formIdInput: '[data-sf-role="form-id"]'
        };

        window.dataLayer = window.dataLayer || [];

        var formContainers = $(selectors.formContainer);
        var initializeFormTracking = function (element) {
            var formElement = $(element);
            var formIdInput = formElement.find(selectors.formIdInput);
            var formId = (formIdInput.length > 0 ? formIdInput.val() : null) ||
                         formElement.attr('id') || 
                         formElement.find('form').attr('id') || 
                         'unknown-form';

            formElement.on("form-page-changed", function (e, index, previousIndex) {
                if (index > previousIndex) {
                    var currentStep = index + 1;

                    window.dataLayer.push({
                        event: "ga4.eec.form_step",
                        form_id: formId,
                        step: currentStep.toString()
                    });

                    console.log('DataLayer push - Form Step:', {
                        form_id: formId,
                        step: currentStep
                    });
                }
            });
        };

        formContainers.each(function (i, element) {
            initializeFormTracking(element);
        });
    });
})(jQuery);