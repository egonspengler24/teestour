'use strict';

(function () {
  var TOUR = window.TOUR;
  var $ = function (id) { return document.getElementById(id); };

  var audio = $('audio');
  var frame = $('frame');
  var dots = $('dots');
  var seek = $('seek');
  var playButton = $('play');
  var autoNext = $('auto-next');
  var problem = $('problem');

  var current = null;   // the stop being shown
  var slide = -1;       // which of its images is showing
  var timedSlide = -1;  // which image the commentary has reached
  var seeking = false;

  // ---- Tour stop list ----

  function buildList() {
    var list = $('stops');
    TOUR.floors.forEach(function (floor) {
      var section = document.createElement('section');
      var heading = document.createElement('h2');
      heading.textContent = floor.name;
      var ol = document.createElement('ol');
      floor.stops.forEach(function (stop) {
        var li = document.createElement('li');
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'stop';
        button.dataset.id = stop.id;

        var img = document.createElement('img');
        img.src = 'images/tour/' + stop.id + '-thumb.webp';
        img.alt = '';
        img.width = 320;
        img.height = 200;
        img.loading = 'lazy';

        var title = document.createElement('span');
        title.className = 'stop-title';
        title.textContent = stop.title;

        var time = document.createElement('span');
        time.className = 'stop-time';
        time.textContent = TOUR.time(stop.seconds);

        button.append(img, title, time);
        button.addEventListener('click', function () {
          if (current === stop) {
            toggle();
          } else {
            show(stop);
            play();
          }
          bringStageIntoView();
        });
        li.appendChild(button);
        ol.appendChild(li);
      });
      section.append(heading, ol);
      list.appendChild(section);
    });
  }

  // On small screens the pictures are above the list, so go back up to them.
  function bringStageIntoView() {
    if ($('stage').getBoundingClientRect().top < 0) {
      var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    }
  }

  // ---- Showing a stop ----

  function show(stop) {
    current = stop;
    slide = timedSlide = -1;
    problem.hidden = true;

    audio.src = 'audio/' + stop.id + '.mp3';
    $('title').textContent = stop.title;
    $('floor').textContent = stop.floor;
    $('player-title').textContent = stop.title;
    $('look-around').href = '360/#stop=' + stop.id;
    document.title = stop.title + ' – St Thomas Centre Audio Tour';
    history.replaceState(null, '', '#' + stop.id);

    frame.replaceChildren();
    dots.replaceChildren();
    stop.images.forEach(function (alt, i) {
      var img = document.createElement('img');
      img.src = 'images/tour/' + stop.id + '-' + (i + 1) + '.webp';
      img.alt = alt;
      frame.appendChild(img);

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Picture ' + (i + 1) + ': ' + alt);
      dot.addEventListener('click', function () { showSlide(i); });
      dots.appendChild(dot);
    });
    showSlide(0);

    document.querySelectorAll('.stop').forEach(function (button) {
      if (button.dataset.id === stop.id) {
        button.setAttribute('aria-current', 'true');
      } else {
        button.removeAttribute('aria-current');
      }
    });

    var index = TOUR.stops.indexOf(stop);
    $('previous').disabled = index === 0;
    $('next').disabled = index === TOUR.stops.length - 1;

    updateTime();
    updateMediaSession();
  }

  function showSlide(i) {
    slide = i;
    Array.from(frame.children).forEach(function (img, n) {
      img.classList.toggle('showing', n === i);
      img.setAttribute('aria-hidden', n === i ? 'false' : 'true');
    });
    Array.from(dots.children).forEach(function (dot, n) {
      dot.setAttribute('aria-pressed', n === i ? 'true' : 'false');
    });
  }

  // ---- Playback ----

  function play() {
    audio.play().catch(function (error) {
      // NotAllowedError: the browser wants a tap first. AbortError: another
      // stop was chosen before this one started. Neither is a fault.
      if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
        problem.hidden = false;
      }
    });
  }

  function toggle() {
    if (audio.paused) { play(); } else { audio.pause(); }
  }

  function move(step) {
    var stop = TOUR.stops[TOUR.stops.indexOf(current) + step];
    if (!stop) { return; }
    var wasPlaying = !audio.paused || audio.ended;
    show(stop);
    if (wasPlaying) { play(); }
  }

  function duration() {
    return isFinite(audio.duration) && audio.duration > 0 ? audio.duration : current.seconds;
  }

  function updateTime() {
    var total = duration();
    var now = seeking ? Number(seek.value) : audio.currentTime;
    seek.max = total;
    if (!seeking) { seek.value = now; }
    seek.style.setProperty('--done', (now / total * 100) + '%');
    seek.setAttribute('aria-valuetext', TOUR.time(now) + ' of ' + TOUR.time(total));
    $('elapsed').textContent = TOUR.time(now);
    $('total').textContent = TOUR.time(total);

    // Share the pictures out evenly over the commentary. A picture picked by
    // hand stays until the next one is due.
    var due = Math.min(current.images.length - 1, Math.floor(now / total * current.images.length));
    if (due !== timedSlide) {
      timedSlide = due;
      showSlide(due);
    }
  }

  function updatePlayButton() {
    var playing = !audio.paused && !audio.ended;
    document.body.classList.toggle('playing', playing);
    playButton.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }

  // Lock screen and headphone controls.
  function updateMediaSession() {
    if (!('mediaSession' in navigator) || !window.MediaMetadata) { return; }
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title,
      artist: 'St Thomas Centre Tour',
      album: current.floor,
      artwork: [{ src: 'images/tour/' + current.id + '-1.webp', type: 'image/webp' }]
    });
  }

  // ---- Wiring ----

  playButton.addEventListener('click', toggle);
  $('previous').addEventListener('click', function () { move(-1); });
  $('next').addEventListener('click', function () { move(1); });
  $('back').addEventListener('click', function () {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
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
  audio.addEventListener('playing', function () { problem.hidden = true; });
  audio.addEventListener('error', function () { problem.hidden = false; });
  audio.addEventListener('ended', function () {
    if (autoNext.checked) { move(1); }
  });

  // Remember the "play the next stop" choice. Storage can be blocked.
  try { autoNext.checked = localStorage.getItem('tour-auto-next') !== 'off'; } catch (e) {}
  autoNext.addEventListener('change', function () {
    try { localStorage.setItem('tour-auto-next', autoNext.checked ? 'on' : 'off'); } catch (e) {}
  });

  if ('mediaSession' in navigator) {
    [['previoustrack', -1], ['nexttrack', 1]].forEach(function (action) {
      try {
        navigator.mediaSession.setActionHandler(action[0], function () { move(action[1]); });
      } catch (e) {}
    });
  }

  window.addEventListener('hashchange', function () {
    var stop = TOUR.find(location.hash.slice(1));
    if (stop && stop !== current) {
      audio.pause();
      show(stop);
    }
  });

  buildList();
  show(TOUR.find(location.hash.slice(1)) || TOUR.stops[0]);
})();
