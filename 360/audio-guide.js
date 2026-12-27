'use strict';

/*
 * Optional audio guide for the 360 tour. Nothing plays until the visitor
 * presses play. From then on the commentary follows them from room to room,
 * until they pause it.
 *
 * index.js sends a "scenechange" event on window whenever the room changes.
 * Which commentary belongs to which room is set in ../js/tour-data.js.
 */
(function () {
  var TOUR = window.TOUR;
  var $ = function (id) { return document.getElementById(id); };

  var audio = $('audio');
  var playButton = $('play');
  var choices = $('guideChoices');
  var seek = $('seek');

  var following = false; // play the commentary for each new room?
  var roomStops = [];    // the stops that belong to this room
  var current = null;    // the stop that is loaded
  var seeking = false;

  window.addEventListener('scenechange', function (event) {
    roomStops = (TOUR.sceneStops[event.detail.id] || []).map(TOUR.find);

    // Carry on if what is playing covers this room too, such as Rooms 1 and 2.
    if (!audio.paused && roomStops.indexOf(current) !== -1) {
      render();
      return;
    }

    var wanted = event.detail.stop;
    load(roomStops.indexOf(wanted) !== -1 ? wanted : roomStops[0] || null);
    if (current && following) { play(); }
  });

  function load(stop) {
    current = stop;
    if (stop) {
      audio.src = '../audio/' + stop.id + '.mp3';
    } else {
      audio.pause();
    }
    render();
  }

  function play() {
    audio.play().catch(function (error) {
      // NotAllowedError: the browser wants a tap first. AbortError: the
      // visitor moved on before this one started. Neither is a fault.
      if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') { showProblem(); }
    });
  }

  function showProblem() {
    choices.replaceChildren();
    $('guideTitle').textContent = 'This commentary didn’t load. Try again.';
  }

  function render() {
    // One clip: show its title. Several: the choices show the titles.
    choices.replaceChildren();
    if (roomStops.length > 1) {
      $('guideTitle').textContent = '';
      roomStops.forEach(function (stop) {
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = stop.title;
        button.setAttribute('aria-pressed', stop === current ? 'true' : 'false');
        button.addEventListener('click', function () {
          load(stop);
          play();
        });
        choices.appendChild(button);
      });
    } else {
      $('guideTitle').textContent = current ? 'Audio guide: ' + current.title : 'No commentary for this room';
    }

    playButton.disabled = $('back').disabled = seek.disabled = !current;
    $('audioTourLink').href = '../audio_tour.html' + (current ? '#' + current.id : '');
    updateTime();
    updatePlayButton();
  }

  function updateTime() {
    var total = !current ? 0 : isFinite(audio.duration) && audio.duration > 0 ? audio.duration : current.seconds;
    var now = !current ? 0 : seeking ? Number(seek.value) : audio.currentTime;
    seek.max = total || 1;
    if (!seeking) { seek.value = now; }
    seek.style.setProperty('--done', (total ? now / total * 100 : 0) + '%');
    seek.setAttribute('aria-valuetext', TOUR.time(now) + ' of ' + TOUR.time(total));
    $('elapsed').textContent = TOUR.time(now);
    $('total').textContent = TOUR.time(total);
  }

  function updatePlayButton() {
    var playing = !audio.paused && !audio.ended;
    document.body.classList.toggle('playing', playing);
    playButton.setAttribute('aria-label', playing ? 'Pause audio guide' : 'Play audio guide');
  }

  playButton.addEventListener('click', function () {
    if (audio.paused) { play(); } else { audio.pause(); }
  });
  $('back').addEventListener('click', function () {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
  });

  seek.addEventListener('input', function () { seeking = true; updateTime(); });
  seek.addEventListener('change', function () {
    audio.currentTime = Number(seek.value);
    seeking = false;
    updateTime();
  });
  // Arrow keys on the slider should not also turn the view.
  seek.addEventListener('keydown', function (event) { event.stopPropagation(); });

  // Pausing by any route (this button, headphones, the lock screen) stops the
  // guide following. Reaching the end, or a room with nothing to say, doesn't.
  audio.addEventListener('play', function () { following = true; });
  audio.addEventListener('pause', function () {
    if (current && !audio.ended) { following = false; }
  });

  ['play', 'pause', 'ended', 'emptied'].forEach(function (name) {
    audio.addEventListener(name, updatePlayButton);
  });
  ['timeupdate', 'loadedmetadata', 'seeked'].forEach(function (name) {
    audio.addEventListener(name, updateTime);
  });
  audio.addEventListener('error', function () { if (current) { showProblem(); } });
})();
