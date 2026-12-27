/*
 * Copyright 2016 Google Inc. All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Modified for the St Thomas Centre tour: the controls, room list and hotspots
 * have been rewritten to match the audio tour.
 */
'use strict';

(function () {
  var Marzipano = window.Marzipano;
  var screenfull = window.screenfull;
  var data = window.APP_DATA;
  var TOUR = window.TOUR;
  var $ = function (id) { return document.getElementById(id); };

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 16 3.5 14 12 5.5l8.5 8.5-2 2L12 9.5z"/></svg>';
  var INFO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 5h3v3h-3zM10.5 10h3v9h-3z"/></svg>';

  // Every scene id, in the order of the room list.
  var order = TOUR.rooms.reduce(function (all, floor) { return all.concat(floor.scenes); }, []);

  var current = null;

  // ---- Viewer ----

  var viewer = new Marzipano.Viewer($('pano'), {
    controls: { mouseViewMode: data.settings.mouseViewMode }
  });

  // Marzipano follows the window's size. The picture also changes size when
  // the room list opens and closes.
  if (window.ResizeObserver) {
    new ResizeObserver(function () { viewer.updateSize(); }).observe($('pano'));
  }

  var scenes = {};
  data.scenes.forEach(function (sceneData) {
    var tiles = 'tiles/' + sceneData.id;
    var limiter = Marzipano.RectilinearView.limit.traditional(sceneData.faceSize, 100 * Math.PI / 180, 120 * Math.PI / 180);
    var view = new Marzipano.RectilinearView(sceneData.initialViewParameters, limiter);
    var scene = viewer.createScene({
      source: Marzipano.ImageUrlSource.fromString(tiles + '/{z}/{f}/{y}/{x}.jpg', { cubeMapPreviewUrl: tiles + '/preview.jpg' }),
      geometry: new Marzipano.CubeGeometry(sceneData.levels),
      view: view,
      pinFirstLevel: true
    });
    scenes[sceneData.id] = { data: sceneData, scene: scene, view: view };
  });

  // The hotspots need the names of the other scenes, so they come second.
  data.scenes.forEach(function (sceneData) {
    var container = scenes[sceneData.id].scene.hotspotContainer();
    // Where two doors are close together, put every other label above its arrow.
    var last = null;
    sceneData.linkHotspots.slice().sort(function (a, b) { return a.yaw - b.yaw; }).forEach(function (hotspot) {
      var above = Boolean(last && !last.above && hotspot.yaw - last.yaw < 0.4);
      last = { yaw: hotspot.yaw, above: above };
      container.createHotspot(linkHotspot(hotspot, above), { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });
    sceneData.infoHotspots.forEach(function (hotspot) {
      container.createHotspot(infoHotspot(hotspot), { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });
  });

  // ---- Hotspots ----

  function hotspotButton(className, icon) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'hotspot ' + className;
    button.innerHTML = '<span class="hotspot-icon">' + icon + '</span>';
    // Stop the view from moving when a hotspot is touched.
    ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'wheel', 'mousewheel'].forEach(function (name) {
      button.addEventListener(name, function (event) { event.stopPropagation(); }, { passive: true });
    });
    return button;
  }

  function linkHotspot(hotspot, labelAbove) {
    var button = hotspotButton('hotspot-link' + (labelAbove ? ' label-above' : ''), ARROW);
    button.firstChild.firstChild.style.transform = 'rotate(' + hotspot.rotation + 'rad)';
    var label = document.createElement('span');
    label.className = 'hotspot-label';
    label.textContent = scenes[hotspot.target].data.name;
    button.appendChild(label);
    button.addEventListener('click', function () { goTo(hotspot.target); });
    return button;
  }

  function infoHotspot(hotspot) {
    var button = hotspotButton('hotspot-info', INFO);
    var title = plainText(hotspot.title);
    button.setAttribute('aria-label', title);
    button.addEventListener('click', function () {
      $('infoTitle').textContent = title;
      $('infoText').textContent = plainText(hotspot.text);
      $('info').hidden = false;
    });
    return button;
  }

  // Marzipano's editor saves hotspot text as HTML, with things like &nbsp;
  function plainText(html) {
    return new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
  }

  $('infoClose').addEventListener('click', function () { $('info').hidden = true; });

  // ---- Moving between rooms ----

  // The optional stop is an audio tour stop to look at within the room.
  function goTo(id, stop) {
    var room = scenes[id];
    current = id;

    viewer.stopMovement();
    room.view.setParameters(room.data.initialViewParameters);
    if (stop && stop.view.yaw !== undefined) {
      room.view.setParameters({ yaw: stop.view.yaw, pitch: stop.view.pitch });
    }
    room.scene.switchTo();
    updateRotation();

    $('info').hidden = true;
    $('roomName').textContent = room.data.name;
    document.title = room.data.name + ' – St Thomas Centre 360° Tour';
    history.replaceState(null, '', '#room=' + id);

    $('rooms').querySelectorAll('.stop').forEach(function (button) {
      if (button.dataset.id === id) {
        button.setAttribute('aria-current', 'true');
        keepInView(button);
      } else {
        button.removeAttribute('aria-current');
      }
    });

    var index = order.indexOf(id);
    $('previous').disabled = index === 0;
    $('next').disabled = index === order.length - 1;

    // Tell the audio guide which room we are in.
    window.dispatchEvent(new CustomEvent('scenechange', { detail: { id: id, stop: stop || null } }));
  }

  function move(step) {
    var id = order[order.indexOf(current) + step];
    if (id) { goTo(id); }
  }

  $('previous').addEventListener('click', function () { move(-1); });
  $('next').addEventListener('click', function () { move(1); });

  // ---- Room list ----

  var wide = window.matchMedia('(min-width: 900px)');

  function buildRooms() {
    TOUR.rooms.forEach(function (floor) {
      var section = document.createElement('section');
      var heading = document.createElement('h2');
      heading.textContent = floor.name;
      var ol = document.createElement('ol');
      floor.scenes.forEach(function (id) {
        var img = document.createElement('img');
        img.src = '../images/tour/rooms/' + id + '.webp';
        img.alt = '';
        img.width = 320;
        img.height = 200;
        img.loading = 'lazy';

        var title = document.createElement('span');
        title.className = 'stop-title';
        title.textContent = scenes[id].data.name;

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'stop';
        button.dataset.id = id;
        button.append(img, title);
        button.addEventListener('click', function () {
          goTo(id);
          // On small screens the list covers the picture.
          if (!wide.matches) {
            showRooms(false);
            $('roomsToggle').focus();
          }
        });

        var li = document.createElement('li');
        li.appendChild(button);
        ol.appendChild(li);
      });
      section.append(heading, ol);
      $('rooms').appendChild(section);
    });
  }

  function showRooms(show) {
    $('rooms').hidden = !show;
    document.body.classList.toggle('rooms-open', show);
    $('roomsToggle').setAttribute('aria-expanded', show ? 'true' : 'false');
    $('roomsLabel').textContent = show ? 'Hide rooms' : 'Rooms';
    if (show) {
      var button = $('rooms').querySelector('[aria-current]');
      if (button) { keepInView(button); }
    }
  }

  // Scroll the list itself, only as far as needed.
  function keepInView(button) {
    var list = $('rooms');
    var box = list.getBoundingClientRect();
    var item = button.getBoundingClientRect();
    if (item.top < box.top + 40) {
      list.scrollTop -= box.top + 40 - item.top;
    } else if (item.bottom > box.bottom - 16) {
      list.scrollTop += item.bottom - box.bottom + 16;
    }
  }

  $('roomsToggle').addEventListener('click', function () { showRooms($('rooms').hidden); });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') { return; }
    if (!$('info').hidden) {
      $('info').hidden = true;
    } else if (!wide.matches && !$('rooms').hidden) {
      showRooms(false);
      $('roomsToggle').focus();
    }
  });

  // Open beside the picture on wide screens, tucked away on small ones.
  var followWidth = function () { showRooms(wide.matches); };
  if (wide.addEventListener) {
    wide.addEventListener('change', followWidth);
  } else {
    wide.addListener(followWidth); // Safari 13 and earlier
  }

  // ---- Turning by itself and full screen ----

  var rotating = data.settings.autorotateEnabled;
  var autorotate = Marzipano.autorotate({ yawSpeed: 0.03, targetPitch: 0, targetFov: Math.PI / 2 });

  function updateRotation() {
    $('rotateToggle').setAttribute('aria-pressed', rotating ? 'true' : 'false');
    if (rotating) {
      viewer.startMovement(autorotate);
      viewer.setIdleMovement(3000, autorotate);
    } else {
      viewer.stopMovement();
      viewer.setIdleMovement(Infinity);
    }
  }

  $('rotateToggle').addEventListener('click', function () {
    rotating = !rotating;
    updateRotation();
  });

  // iPhones have no full screen mode for pages, so the button stays hidden.
  if (screenfull.enabled && data.settings.fullscreenButton) {
    $('fullscreenToggle').hidden = false;
    $('fullscreenToggle').addEventListener('click', function () { screenfull.toggle(); });
    screenfull.on('change', function () {
      $('fullscreenToggle').setAttribute('aria-pressed', screenfull.isFullscreen ? 'true' : 'false');
    });
  }

  // ---- Look around buttons ----

  [
    ['viewUp', 'y', -0.7], ['viewDown', 'y', 0.7],
    ['viewLeft', 'x', -0.7], ['viewRight', 'x', 0.7],
    ['viewIn', 'zoom', -0.7], ['viewOut', 'zoom', 0.7]
  ].forEach(function (control) {
    viewer.controls().registerMethod(
      control[0],
      new Marzipano.ElementPressControlMethod($(control[0]), control[1], control[2], 3),
      true
    );
  });

  // ---- Start ----

  // Links can ask for a room (#room=4-kitchen) or an audio tour stop
  // (#stop=point6).
  function openLink() {
    var link = /^#(room|stop)=([\w-]+)$/.exec(location.hash);
    if (!link) { return false; }
    if (link[1] === 'room') {
      if (!scenes[link[2]]) { return false; }
      goTo(link[2]);
      return true;
    }
    var stop = TOUR.find(link[2]);
    if (!stop) { return false; }
    goTo(stop.view.scene, stop);
    return true;
  }

  window.addEventListener('hashchange', openLink);

  buildRooms();
  showRooms(wide.matches);
  if (!openLink()) { goTo(data.scenes[0].id); }
})();
