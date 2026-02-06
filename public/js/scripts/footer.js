/*=========================================================================================
  File Name: footer.js
  Description: Template footer js.
  ----------------------------------------------------------------------------------------
  Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: hhttp://www.themeforest.net/user/pixinvent
==========================================================================================*/

//Check to see if the window is top if not then display button
// $(document).ready(function(){
    // $(window).scroll(function(){
    //     if ($(this).scrollTop() > 400) {
    //         $('.scroll-top').fadeIn();
    //     } else {
    //         $('.scroll-top').fadeOut();
    //     }
    // });
    //
    // //Click event to scroll to top
    // $('.scroll-top').click(function(){
    //     $('html, body').animate({scrollTop : 0},1000);
    // });
    //


// });

function ImagePreview(input,MaxSize,Format,ElementPreview) {
    $('#ChangeProfile').attr("disabled","disabled");
    var bytes = input.files[0].size;
    var ext = $(input).val().split('.').pop().toLowerCase();
    if ($.inArray(ext, Format) == -1){
        Warning('Warning!',"Invalid Image Format! Image Format Must Be "+Format+".");
        $(input).val(null);
    }else{
        if (bytes >= MaxSize) {
            bytes = (bytes / 1024).toFixed(2) + ' KB';
            Warning('Warning!',"Maximum Image size:350 KB <br> the size of the image is : " + bytes);
            $(input).val(null);
        } else {
            if (input.files && input.files[0]) {
                var reader = new FileReader();
                reader.onload = function (e) {
                    $(ElementPreview).attr('src',  e.target.result );
                    $(ElementPreview).hide();
                    $(ElementPreview).fadeIn(650);
                }
                reader.readAsDataURL(input.files[0]);
                $('#ChangeProfile').removeAttr("disabled");
            }
        }
    }
}

function Warning(title,description){
    Swal.fire({
        title: title,
        // text: description,
        type: "warning",
        confirmButtonClass: 'btn btn-primary',
        buttonsStyling: false,
        html: description,
    });
}

$('body').on('click','.action .delete', function () {
    var id=$(this).parent().data('id');
    var model=$(this).parent().data('model');
    Swal.fire({
        title: 'Are you sure?',
        //text: "You won't be able to revert this!",
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancel',
        confirmButtonText:'Yes, delete it!',
        confirmButtonClass: 'btn btn-primary',
        cancelButtonClass: 'btn btn-danger ml-1',
        buttonsStyling: false,
    }).then(function (result) {
        if (result.value) {
            $('.delete-form-box form').append('<input type="submit" value="'+id+'" name="Delete">');
            $('.delete-form-box form').attr('action',model);
            $('.delete-form-box form input').click();
        }
    })
});
$('body').on('click','.action .disabled', function () {
    var id=$(this).parent().data('id');
    var model=$(this).parent().data('model');
    Swal.fire({
        title: 'Are you sure?',
        //text: "You want to disable!",
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Yes, disable it!',
        confirmButtonClass: 'btn btn-primary',
        cancelButtonClass: 'btn btn-danger ml-1',
        buttonsStyling: false,
    }).then(function (result) {
        if (result.value) {
            $('.delete-form-box').html('<form method="post"><input type="submit" value="'+id+'" name="Disabled'+model+'"></form>');
            $('.delete-form-box form input').click();
        }
    })
});
$('body').on('click','.action .activate', function () {
    var id=$(this).parent().data('id');
    var model=$(this).parent().data('model');
    Swal.fire({
        title: 'Are you sure?',
        //text: "You want to activate!",
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Yes, activate!',
        confirmButtonClass: 'btn btn-primary',
        cancelButtonClass: 'btn btn-danger ml-1',
        buttonsStyling: false,
    }).then(function (result) {
        if (result.value) {
            $('.delete-form-box').html('<form method="post"><input type="submit" value="'+id+'" name="Activate'+model+'"></form>');
            $('.delete-form-box form input').click();
        }
    })
});

$(".select2").select2({
    // the following code is used to disable x-scrollbar when click in select input and
    // take 100% width in responsive also
    placeholder: "Select",
    dropdownAutoWidth: true,
    width: '100%'
});

function numberFormat(nStr)
{
    nStr += '';
    x = nStr.split('.');
    x1 = x[0];
    x2 = x.length > 1 ? '.' + x[1] : '';
    var rgx = /(\d+)(\d{3})/;
    while (rgx.test(x1)) {
        x1 = x1.replace(rgx, '$1' + ',' + '$2');
    }
    return x1 + x2;
}

$('body').on('keyup','.number-format',function () {
    let val=$(this).val();
    if(val!='') {
        val = val.split(',').join('');
        val = parseInt(val);

        $(this).val(numberFormat(val));
    }
});
