$(function () {
  $('#tabs').tabs();
  $('#date').datepicker({ dateFormat: 'dd.mm.yy' });
  $('#acc').accordion({ heightStyle: 'content', collapsible: true });
  $('#gallery').unitegallery({ gallery_theme: 'tiles' });
  $('#slider').unitegallery({ gallery_theme: 'slider' });
  $('#videos').unitegallery({ gallery_theme: 'video' });

  var u = encodeURIComponent(location.href);
  $('#fb').attr('href', 'https://www.facebook.com/sharer/sharer.php?u=' + u);
  $('#tw').attr('href', 'https://twitter.com/intent/tweet?url=' + u);
  $('#pin').attr('href', 'https://pinterest.com/pin/create/button/?url=' + u);

  function tick() {
    $('#clock').text(new Date().toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv' }));
  }
  tick();
  setInterval(tick, 1000);

  $.getJSON('https://api.open-meteo.com/v1/forecast?latitude=49.84&longitude=24.03&current=temperature_2m,wind_speed_10m')
    .done(function (d) {
      $('#weather').text(d.current.temperature_2m + ' °C, вітер ' + d.current.wind_speed_10m + ' км/год');
    })
    .fail(function () { $('#weather').text('Погода недоступна'); });

  $.getJSON('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json')
    .done(function (d) {
      $('#rates').empty();
      d.filter(function (x) { return x.cc === 'USD' || x.cc === 'EUR'; })
       .forEach(function (x) { $('#rates').append('<div>' + x.cc + ': ' + x.rate.toFixed(2) + ' грн</div>'); });
    })
    .fail(function () { $('#rates').text('Курс недоступний'); });
});
