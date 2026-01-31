function addFormIdToDataLayer(formId) {
    let formIdElement = document.getElementById(formId);
    if (!formIdElement) {
        return;
    }


    if (jQuery) {
        $("#" + formId).on("submit-reCaptcha", function () {
            addDataLayer();
        });
    }
    formIdElement.addEventListener('submit', function (event) {
        addDataLayer();
    });

    function addDataLayer() {
        let formTrackingStatus = formIdElement.parentElement.querySelectorAll('input[name="formtrackingstatus"]');
        let formTrackValue = 0;

        if (formTrackingStatus.length != 0) {
            formTrackValue = formTrackingStatus[0].value;
        }

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'form_submit',
            'form_id': formId,
            'form_tracking_status': formTrackValue
        });
    }
}