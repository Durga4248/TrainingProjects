$(document).ready(function () {

    $("form").submit(function (event) {
        event.preventDefault();
    });

    //first name
    $('#firstNameCheck').hide();
    let firstnameError = true;
    let regex_firstname = new RegExp(/^[A-Za-z]+$/);
    $('#first_name').focusout(function () {
        validateFirstName();
    });

    function validateFirstName() {
        let firstnameValue = $('#first_name').val();
        if (firstnameValue.length == '') {
            $('#firstNameCheck').show();
            firstnameError = false;
            return false;
        } else if (!regex_firstname.test(firstnameValue)) {
            $('#firstNameCheck').show();
            $('#firstNameCheck').html("**please enter alphabets only");
            firstnameError = false;
            return false;
        }
        else {
            $('#firstNameCheck').hide();

        }
    }

    //last name
    $('#LastNameCheck').hide();
    let lastnameError = true;
    let regex_lastname = new RegExp(/^[A-Za-z]+$/);
    $('#Last_name').focusout(function () {
        validateLastName();
    });

    function validateLastName() {
        let lastnameValue = $('#Last_name').val();
        if (lastnameValue.length == '') {
            $('#LastNameCheck').show();
            lastnameError = false;
            return false;
        } else if (!regex_lastname.test(lastnameValue)) {
            $('#LastNameCheck').show();
            $('#LastNameCheck').html("**please enter alphabets only");
            lastnameError = false;
            return false;
        }
        else {
            $('#LastNameCheck').hide();

        }
    }


    //Email validation
    $('#emailCheck').hide();
    let emailError = true;
    let regex_email = new RegExp(/^([A-Za-z0-9]+)@([A-Za-z0-9./]+)\.([A-Za-z]{2,7})+$/);
    $('#email').focusout(function () {
        validateEmail();
    });

    function validateEmail() {
        let emailValue = $('#email').val();
        if (emailValue.length == '') {
            $('#emailCheck').show();
            emailError = false;
            return false;
        } else if (!regex_email.test(emailValue)) {
            $('#emailCheck').show();
            $('#emailCheck').html("**Please enter valid email");
            emailError = false;
            return false;
        } else {
            $('#emailCheck').hide();

        }
    }

    //Gender validation
    $('#genderCheck').hide();
    let genderError = true;
    $('input[type=radio][name="gender"]').change(function () {
        validateGender();
    });
    /* $('#gender').keyup(function () {
        validateGender();
    }); */

    function validateGender() {
        var isValid = $("input[name=gender]").is(":checked");
        if (!isValid) {
            $('#genderCheck').show();
            genderError = false;
            return false;
        } else {
            $('#genderCheck').hide();
        }
    }

    //dateOfBirth
    $('#dobCheck').hide();
    let dateError = true;
    $('input[type=text][name="birthday"]').change(function () {
        validatedate();
    })
    /* $('#dob').keyup(function () {
        validatedate();
    }); */

    function validatedate() {
        let date_val = $('#dob').val();
        if (date_val.length == '') {
            $('#dobCheck').show();
            dateError = false;
            return false;
        } else {
            $('#dobCheck').hide();
        }
    }

    $('#dob').datepicker({
        dateFormat: "dd/mm/yy",
        changeMonth: true,
        changeYear: true,
        yearRange: '1900:+0',
    });

    //state 
    $('#StateCheck').hide();
    let stateError = true;
    /* $('#state').keyup(function () {
        validatestate();
    }); */
    $('select[name="state"]').change(function () {
        validatestate();
    })
    function validatestate() {
        let state_val = $('#state').val();
        if (state_val.length == '') {
            $('#StateCheck').show();
            stateError = false;
            return false;
        } else {
            $('#StateCheck').hide();
        }
    }

    //phone
    $('#phoneCheck').hide();
    let regex_phone = new RegExp(/^[0-9]+$/);
    let phoneError = true;
    $('#phone').focusout(function () {
        validatePhone();
    });
    function validatePhone() {
        let state_val = $('#phone').val();
        if (state_val.length == '') {
            $('#phoneCheck').show();
            phoneError = false;
            return false;
        } else if (!regex_phone.test(state_val) || state_val.length > 10 || state_val.length < 10) {
            $('#phoneCheck').show();
            $('#phoneCheck').html("please enter valid phone number")
            phoneError = false;
            return false;
        }
        else {
            $('#phoneCheck').hide();
        }
    }

    //city
    $('#CityCheck').hide();
    let cityError = true;
    let regex_city = new RegExp(/^[A-Za-z]+$/);
    $('#city').focusout(function () {
        validatecity();
    });
    function validatecity() {
        let city_val = $('#city').val();
        if (city_val.length == '') {
            $('#CityCheck').show();
            cityError = false;
            return false;
        } else if (!regex_city.test(city_val)) {
            $('#CityCheck').show();
            $('#CityCheck').html("city name should be in alphabets only")
            cityError = false;
            return false;
        } else {
            $('#CityCheck').hide();
        }
    }

    //address
    $('#AddressCheck').hide();
    let addressError = true;
    $('#address').focusout(function () {
        validateaddress();
    });
    function validateaddress() {
        let address_val = $('#address').val();
        if (address_val.length == '') {
            $('#AddressCheck').show();
            addressError = false;
            return false;
        } else {
            $('#AddressCheck').hide();
        }
    }

    //country
    $('#countryCheck').hide();
    let countryError = true;
    /* $('#country').keyup(function () {
        validateCountry();
    }); */
    $('select[name="country"]').change(function () {
        validateCountry();
    })
    function validateCountry() {
        let country_val = $('#country').val();
        if (country_val.length == '') {
            $('#countryCheck').show();
            countryError = false;
            return false;
        } else {
            $('#countryCheck').hide();
        }
    }

    //pincode
    $('#codeCheck').hide();
    let regex_pincode = new RegExp(/^[0-9]+$/);
    let codeError = true;
    $('#pincode').focusout(function () {
        validateCode();
    });
    function validateCode() {
        let country_val = $('#country').val();
        let pincode_val = $('#pincode').val();
        if (pincode_val.length == '') {
            $('#codeCheck').show();
            codeError = false;
            return false;
        } else if (country_val == 'US') {
            if (!regex_pincode.test(pincode_val) || pincode_val.length > 5 || pincode_val.length < 5) {
                $('#codeCheck').show();
                $('#codeCheck').html("please enter valid pincode")
                codeError = false;
                return false;
            }else{
                $('#codeCheck').hide();
            }

        } else if (country_val == 'India') {
            if (!regex_pincode.test(pincode_val) || pincode_val.length > 6 || pincode_val.length < 6) {
                $('#codeCheck').show();
                $('#codeCheck').html("please enter valid pincode")
                codeError = false;
                return false;
            }else{
                $('#codeCheck').hide();
            }
        }
       
    }


    //submit button
    $('#submitbtn').click(function () {
        validateFirstName(); validateEmail(); validateLastName(); validateGender(); validatedate(); validatestate(); validatecity(); validateaddress(); validateCode(); validateCountry(); validatePhone();
        if (firstnameError == true && emailError == true && lastnameError == true && genderError == true && dateError == true && stateError == true && cityError == true && addressError == true && codeError == true && countryError == true && phoneError == true) {
            return true;
        } else {
            return false;
        }
    })


})