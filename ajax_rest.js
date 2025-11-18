$(document).ready(function () {
  $("form").submit(function (event) {
    var formData = {
      query: $("#ip").val(),
    };
    
    if (!formData.query) {
        alert("Введите IP-адрес");
        return;
    }
    
	var url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address";
	var token = "9776d6e7df63ef0533a43328833b058de19d6ea0";

    $.ajax({
      type: "GET",
      url: url + "?query=" + formData.query,
	  beforeSend: function(xhr) {
         xhr.setRequestHeader("Authorization", "Token "+ token) 
        },
      data: '',
      dataType: "json",
      encode: true,
    }).done(function (result) {
        console.log(result);
        $("#result").html(
        '<div class="success">' +
        '<strong>Город:</strong> ' + result.location.data.city + '<br>' +
        '</div>'
        );
	});

    event.preventDefault();
  });
});