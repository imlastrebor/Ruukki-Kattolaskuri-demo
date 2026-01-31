;(function ($) {
    $(function () {
        window.dataLayer = window.dataLayer || [];

        var selectors = {
            formContainer: '[data-sf-role="form-container"]',
            separator: '[data-sf-role="separator"]',
            formIdInput: '[data-sf-role="form-id"]'
        };

        var formContainers = $(selectors.formContainer);

        var initializeFormEntryTracking = function (element) {
            var formElement = $(element);
            var formIdInput = formElement.find(selectors.formIdInput);
            var formId = (formIdInput.length > 0 ? formIdInput.val() : null) ||
                         formElement.attr('id') || 
                         formElement.find('form').attr('id') || 
                         'unknown-form';
            
            var hasTrackedEntry = false;
            formElement.on('click.formentry', function() {
                if (!hasTrackedEntry) {
                    hasTrackedEntry = true;

                    window.dataLayer.push({
                        event: "ga4.eec.form_entry",
                        form_id: formId,
                        step: "1"
                    });

                    console.log('DataLayer push - Form Entry:', {
                        form_id: formId,
                        step: "1"
                    });

                    formElement.off('click.formentry focus.formentry');
                }
            });

            formElement.on('focus.formentry', 'input, textarea, select', function() {
                if (!hasTrackedEntry) {
                    hasTrackedEntry = true;

                    window.dataLayer.push({
                        event: "ga4.eec.form_entry",
                        form_id: formId,
                        step: "1"
                    });

                    console.log('DataLayer push - Form Entry (via focus):', {
                        form_id: formId,
                        step: "1"
                    });

                    formElement.off('click.formentry focus.formentry');
                }
            });
        };

        formContainers.each(function (i, element) {
            initializeFormEntryTracking(element);
        });
    });
})(jQuery);
