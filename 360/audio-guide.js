'use strict';

/*
 * Optional audio guide for the 360 tour. It is off until the visitor turns it
 * on, and then plays the commentary for each room as they move into it.
 *
 * index.js sends a "scenechange" event on window whenever the room changes.
 * Which commentary belongs to which room is set in ../js/tour-data.js.
 */
(function () {
  var TOUR = window.TOUR;
  var $ = function (id) { return document.getElementById(id); };

  var audio = $('guideAudio');
  var playButton = $('guidePlay');
  var choices = $('guideChoices');
  var seek = $('guideSeek');

  var on = false;
  var sceneStops = [];  // the stops that belong to this room
  var current = null;   // the stop that is loaded
  var preferred = null; // a stop asked for by a link from the audio tour
  var seeking = false;

  window.addEventListener('scenechange', function (event) {
    sceneStops = (TOUR.sceneStops[event.detail.id] || []).map(TOUR.find);
    if (event.detail.stop) { preferred = event.detail.stop; }
    if (on) { enterRoom(); }
  });

  $('guideOpen').addEventListener('click', function () {
    on = true;
    document.body.classList.add('guide-on');
    enterRoom();
    playButton.focus();
  });

  $('guideClose').addEventListener('click', function () {
    on = false;
    audio.pause();
    document.body.classList.remove('guide-on');
    $('guideOpen').focus();
  });

  function enterRoom() {
    // Carry on if what is playing covers this room too, such as Rooms 1 and 2.
    if (current && sceneStops.indexOf(current) !== -1 && !audio.paused) {
      preferred = null;
      render();
      return;
    }
    var stop = sceneStops.indexOf(preferred) !== -1 ? preferred : sceneStops[0];
    preferred = null;
    if (stop) {
      load(stop);
    } else {
      audio.pause();
      current = null;
      render();
    }
  }

  function load(stop) {
    current = stop;
    audio.src = '../audio/' + stop.id + '.mp3';
    render();
    play();
  }

  function play() {
    audio.play().catch(function (error) {
      // NotAllowedError: the browser wants a tap first. AbortError: the
      // visitor moved on before this one started. Neither is a fault.
      if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') { showProblem(); }
    });
  }

  function showProblem() {
    $('guideTitle').textContent = 'This commentary didn’t load. Try again.';
  }

  function render() {
    document.body.classList.toggle('guide-silent', !current);
    $('guideTitle').textContent = current ? current.title : 'No commentary for this room';

    choices.replaceChildren();
    if (current && sceneStops.length > 1) {
      sceneStops.forEach(function (stop) {
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = stop.title;
        button.setAttribute('aria-pressed', stop === current ? 'true' : 'false');
        button.addEventListener('click', function () { load(stop); });
        choices.appendChild(button);
      });
    }
    updateTime();
  }

  function updateTime() {
    if (!current) { return; }
    var total = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : current.seconds;
    var now = seeking ? Number(seek.value) : audio.currentTime;
    seek.max = total;
    if (!seeking) { seek.value = now; }
    seek.style.setProperty('--done', (now / total * 100) + '%');
    seek.setAttribute('aria-valuetext', TOUR.time(now) + ' of ' + TOUR.time(total));
    $('guideTime').textContent = TOUR.time(now) + ' / ' + TOUR.time(total);
  }

  function updatePlayButton() {
    var playing = !audio.paused && !audio.ended;
    document.body.classList.toggle('guide-playing', playing);
    playButton.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }

  playButton.addEventListener('click', function () {
    if (!current) { return; }
    if (audio.paused) { play(); } else { audio.pause(); }
  });

  seek.addEventListener('input', function () { seeking = true; updateTime(); });
  seek.addEventListener('change', function () {
    audio.currentTime = Number(seek.value);
    seeking = false;
    updateTime();
  });

  ['play', 'pause', 'ended'].forEach(function (name) {
    audio.addEventListener(name, updatePlayButton);
  });
  ['timeupdate', 'loadedmetadata', 'seeked'].forEach(function (name) {
    audio.addEventListener(name, updateTime);
  });
  audio.addEventListener('playing', function () { if (current) { $('guideTitle').textContent = current.title; } });
  audio.addEventListener('error', function () { if (current) { showProblem(); } });
})();
