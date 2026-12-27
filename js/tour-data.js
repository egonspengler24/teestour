/*
 * The list of audio tour stops, shared by the audio tour (audio_tour.html)
 * and the 360 tour (360/index.html).
 *
 * Audio lives in audio/<id>.mp3, the list thumbnail in
 * images/tour/<id>-thumb.webp, and the slideshow in images/tour/<id>-1.webp,
 * <id>-2.webp and so on: one image per entry in `images`, in the order the
 * commentary mentions them. Each entry is the description read out by screen
 * readers.
 *
 * `view` is where "Look around in 360°" goes. Leave out yaw and pitch to use
 * the scene's normal starting position.
 */
window.TOUR = {
  floors: [
    {
      name: 'Outside and entrance',
      stops: [
        { id: 'point1', title: 'Outside the Centre', seconds: 78,
          view: { scene: '7-entrance-well', yaw: 3.14, pitch: 0 },
          images: ['Stone frontage and handrails on Peter Street', 'Looking out of the front doors to the paved ramp', 'The covered way from the rear door to the church'] },
        { id: 'point2', title: 'Stained Glass Window', seconds: 97,
          view: { scene: '21-room-3', yaw: -0.2, pitch: -0.05 },
          images: ['The stained glass window, showing a river, hills and a sunset', 'The window high above the front doors, seen from the lobby', 'The window seen from Room 3'] },
        { id: 'point3', title: 'Entrance Lobby', seconds: 29,
          view: { scene: '7-entrance-well', yaw: 0, pitch: 0.05 },
          images: ['Inner doors from the lobby to the foyer', 'The double-height lobby with the stained glass window above', 'Access panels on the lobby wall'] }
      ]
    },
    {
      name: 'Ground floor',
      stops: [
        { id: 'point4', title: 'Foyer', seconds: 54,
          view: { scene: '0-foyer' },
          images: ['The welcome desk in the foyer', 'The kitchen serving hatch and screen', 'The lift and storage cupboards'] },
        { id: 'point5', title: 'Ground Floor Toilets', seconds: 14,
          view: { scene: '2-changing-places-toilet' },
          images: ['Toilet doors on the ground floor', 'Changing Places toilet with grab rails', 'Changing Places washbasin'] },
        { id: 'point6', title: 'Kitchen', seconds: 37,
          view: { scene: '4-kitchen' },
          images: ['Cookers and fridge in the kitchen', 'The washing-up area', 'The serving hatch to the foyer'] },
        { id: 'point7', title: 'Main Meeting Room – Rooms 1 & 2', seconds: 62,
          view: { scene: '6-room-1' },
          images: ['Rooms 1 and 2 opened up as one large space', 'Outside doors and windows in Room 1', 'Looking from Room 1 into Room 2', 'The kitchen serving hatch in Room 2'] },
        { id: 'point8', title: 'Stairwell', seconds: 21,
          view: { scene: '8-ground-floor-stairwell' },
          images: ['Stairs up from the ground floor', 'Stairs from the first floor landing', 'The screen on the first floor landing'] }
      ]
    },
    {
      name: 'First floor',
      stops: [
        { id: 'point9', title: 'Room 3', seconds: 28,
          view: { scene: '21-room-3' },
          images: ['Room 3, with views of the church and the stained glass window', 'The wall screen in Room 3', 'The door and seating in Room 3'] },
        { id: 'point10', title: 'Counselling Room – Room 4', seconds: 14,
          view: { scene: '20-counselling-room' },
          images: ['Armchair in Room 4', 'Window and chairs in Room 4'] },
        { id: 'point11', title: 'Main Meeting Room – Rooms 5 & 6', seconds: 49,
          view: { scene: '18-room-6' },
          images: ['Rooms 5 and 6 opened up as one large space', 'The wall screen in Room 5', 'Windows and stacked chairs in Room 6', 'The first floor kitchen'] },
        { id: 'point12', title: 'First Floor Toilets', seconds: 11,
          view: { scene: '22-1st-floor-foyer', yaw: 2.35, pitch: 0.05 },
          images: ['The accessible toilet and baby change door', 'The staff corridor, where the third toilet is'] }
      ]
    },
    {
      name: 'First floor offices',
      stops: [
        // This is the first floor staff corridor, not the ground floor scene
        // that the 360 tour calls "Rear Corridor".
        { id: 'point13', title: 'Rear Corridor', seconds: 10,
          view: { scene: '16-office-corridor-centre', yaw: -1.5, pitch: 0.05 },
          images: ['Looking along the staff corridor', 'The staff corridor from the other end'] },
        { id: 'point14', title: 'Church Office', seconds: 24,
          view: { scene: '22-1st-floor-foyer', yaw: -2.45, pitch: 0.05 },
          images: ['The church office reception hatch', 'The church office door'] },
        { id: 'point15', title: 'Staff Office', seconds: 15,
          view: { scene: '10-staff-office' },
          images: ['Staff office windows overlooking the church', 'Desks in the staff office'] },
        { id: 'point16', title: 'Plant Room', seconds: 20,
          view: { scene: '9-plant-room' },
          images: ['Boilers and pipework', 'The control panel'] },
        { id: 'point17', title: 'Counselling Room – Room 8', seconds: 40,
          view: { scene: '12-meeting-room' },
          images: ['Armchairs by the window in Room 8', 'The door to Room 8'] },
        { id: 'point18', title: 'Clergy Office', seconds: 17,
          view: { scene: '13-clergy-office' },
          images: ['Desks in the clergy office', 'The photocopier in the corridor'] },
        { id: 'point19', title: 'Rear Lounge – Room 7', seconds: 26,
          view: { scene: '14-room-7' },
          images: ['The wall screen in Room 7', 'Seating by the window in Room 7'] },
        { id: 'point20', title: 'Rear Entrance', seconds: 18,
          view: { scene: '15-office-corridor-left', yaw: -1.52, pitch: 0.05 },
          images: ['The corridor to the rear entrance', 'The rear entrance door and keypad'] }
      ]
    },
    {
      name: 'Second floor',
      stops: [
        { id: 'point21', title: 'Second Floor Landing', seconds: 30,
          view: { scene: '24-2nd-floor-stairwell' },
          images: ['The top of the stairs on the second floor', 'The store room door', 'The lift on the second floor'] },
        { id: 'point22', title: 'Youth Lounge – Room 9', seconds: 32,
          view: { scene: '26-youth-lounge-' },
          images: ['Sofas in the youth lounge', 'Skylights and storage under the eaves', 'The screen in the youth lounge'] }
      ]
    }
  ],

  // The room list in the 360 tour. Scene names come from 360/data.js and
  // thumbnails from images/tour/rooms/<scene>.webp.
  rooms: [
    { name: 'Ground floor', scenes: ['7-entrance-well', '0-foyer', '3-rear-corridor', '1-exit-to-church', '2-changing-places-toilet', '4-kitchen', '6-room-1', '5-room-2', '8-ground-floor-stairwell'] },
    { name: 'First floor', scenes: ['23-1st-floor-stairwell', '22-1st-floor-foyer', '21-room-3', '20-counselling-room', '19-room-5', '18-room-6', '17-upstairs-kitchen'] },
    { name: 'First floor offices', scenes: ['16-office-corridor-centre', '12-meeting-room', '11-office-corridor-right', '10-staff-office', '9-plant-room', '15-office-corridor-left', '13-clergy-office', '14-room-7'] },
    { name: 'Second floor', scenes: ['24-2nd-floor-stairwell', '25-2nd-floor-connecting-corridor', '26-youth-lounge-'] }
  ],

  // Which commentary belongs to each 360 scene, best match first.
  // Scenes that are not listed have no commentary.
  sceneStops: {
    '0-foyer': ['point4'],
    '1-exit-to-church': ['point5', 'point1'],
    '2-changing-places-toilet': ['point5'],
    '4-kitchen': ['point6'],
    '5-room-2': ['point7'],
    '6-room-1': ['point7'],
    '7-entrance-well': ['point3', 'point2', 'point1'],
    '8-ground-floor-stairwell': ['point8'],
    '9-plant-room': ['point16'],
    '10-staff-office': ['point15'],
    '11-office-corridor-right': ['point13', 'point14'],
    '12-meeting-room': ['point17'],
    '13-clergy-office': ['point18'],
    '14-room-7': ['point19'],
    '15-office-corridor-left': ['point20', 'point13'],
    '16-office-corridor-centre': ['point13', 'point12'],
    '17-upstairs-kitchen': ['point11'],
    '18-room-6': ['point11'],
    '19-room-5': ['point11'],
    '20-counselling-room': ['point10'],
    '21-room-3': ['point9', 'point2'],
    '22-1st-floor-foyer': ['point14', 'point12'],
    '23-1st-floor-stairwell': ['point8'],
    '24-2nd-floor-stairwell': ['point21'],
    '25-2nd-floor-connecting-corridor': ['point21'],
    '26-youth-lounge-': ['point22']
  }
};

window.TOUR.stops = window.TOUR.floors.reduce(function (all, floor) {
  floor.stops.forEach(function (stop) { stop.floor = floor.name; });
  return all.concat(floor.stops);
}, []);

window.TOUR.find = function (id) {
  return window.TOUR.stops.filter(function (stop) { return stop.id === id; })[0] || null;
};

window.TOUR.time = function (seconds) {
  seconds = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(seconds / 60) + ':' + ('0' + seconds % 60).slice(-2);
};
