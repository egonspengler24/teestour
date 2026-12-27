var APP_DATA = {
  "scenes": [
    {
      "id": "0-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.2116980936828083,
        "pitch": 0.17828927924335147,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": 2.8631668097038236,
          "pitch": 0.012624870229460683,
          "rotation": 0,
          "target": "3-rear-corridor"
        },
        {
          "yaw": -1.4995491301544384,
          "pitch": 0.04288789836565954,
          "rotation": 0,
          "target": "7-entrance-well"
        },
        {
          "yaw": 0.2362422784031981,
          "pitch": -0.06567479719495495,
          "rotation": 0,
          "target": "6-room-1"
        },
        {
          "yaw": 1.2056594834039789,
          "pitch": -0.05052422962264913,
          "rotation": 0,
          "target": "5-room-2"
        },
        {
          "yaw": -1.1043082760540877,
          "pitch": -0.008873485960497973,
          "rotation": 0,
          "target": "8-ground-floor-stairwell"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.6899936321444997,
          "pitch": -0.03520962932195815,
          "title": "Store Cupboard",
          "text": ""
        },
        {
          "yaw": -2.5548910322791674,
          "pitch": 0.20142716113291037,
          "title": "Reception Desk",
          "text": ""
        },
        {
          "yaw": -0.6818643446214949,
          "pitch": 0.0023101292670943963,
          "title": "Lift",
          "text": "Provides access to all floors"
        },
        {
          "yaw": -0.20272361517474025,
          "pitch": 0.009511377493129913,
          "title": "Store Cupboard",
          "text": ""
        },
        {
          "yaw": 2.0357317493500977,
          "pitch": 0.016115368452400247,
          "title": "Kitchen Hatch",
          "text": "Used for teas and coffees after our Sunday morning services."
        }
      ]
    },
    {
      "id": "1-exit-to-church",
      "name": "Exit to church",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.26955640669689984,
        "pitch": 0.05140384207648019,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": -2.552863412520484,
          "pitch": 0.07658351343028436,
          "rotation": 0,
          "target": "3-rear-corridor"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.633962206680831,
          "pitch": -0.41272187941429905,
          "title": "Sheltered Walkway",
          "text": ""
        },
        {
          "yaw": -1.1863462241394362,
          "pitch": -0.159809230109623,
          "title": "Toilets",
          "text": ""
        }
      ]
    },
    {
      "id": "2-changing-places-toilet",
      "name": "Changing Places Toilet",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.256174836680053,
          "pitch": -0.053538190000384844,
          "rotation": 0,
          "target": "3-rear-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-rear-corridor",
      "name": "Rear Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 0.6457718232378866,
        "pitch": 0.10920633070971775,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": -0.08028164718066044,
          "pitch": -0.006340213499626657,
          "rotation": 0,
          "target": "2-changing-places-toilet"
        },
        {
          "yaw": -2.842835798574054,
          "pitch": -0.022261732353083374,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": -1.7429033836332533,
          "pitch": -0.2106223256214328,
          "rotation": 0,
          "target": "4-kitchen"
        },
        {
          "yaw": 1.5162329337677578,
          "pitch": 0.09995483977485975,
          "rotation": 0,
          "target": "1-exit-to-church"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.2723200677211963,
        "pitch": 0.09195199287325906,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": -2.03226873770873,
          "pitch": -0.013576902464718543,
          "rotation": 0,
          "target": "3-rear-corridor"
        },
        {
          "yaw": 1.6495660436098492,
          "pitch": -0.024743203379841816,
          "rotation": 0,
          "target": "5-room-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-room-2",
      "name": "Room 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.9579918338724305,
        "pitch": 0.11822883677595897,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": -1.6558146238488902,
          "pitch": -0.0059637659842817214,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": -2.742836802719875,
          "pitch": -0.01665285665355576,
          "rotation": 0,
          "target": "4-kitchen"
        },
        {
          "yaw": -0.8688432051235004,
          "pitch": 0.019046142254158127,
          "rotation": 0,
          "target": "6-room-1"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.337311566896922,
          "pitch": -0.028674467720451347,
          "title": "Kitchen Hatch",
          "text": "Access directly to the kitchen for this multipurpose room."
        },
        {
          "yaw": 0.9872835290877582,
          "pitch": -0.037827920743378485,
          "title": "Store Cupboard",
          "text": ""
        }
      ]
    },
    {
      "id": "6-room-1",
      "name": "Room 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.8965738353013712,
        "pitch": 0.17465439816629313,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": 1.4126441044764704,
          "pitch": 0.0427800888494243,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": 0.3791949949332398,
          "pitch": -0.01241684107613139,
          "rotation": 0,
          "target": "4-kitchen"
        },
        {
          "yaw": -0.04873876385989284,
          "pitch": -0.025713835641113292,
          "rotation": 0,
          "target": "5-room-2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.0011745638613831,
          "pitch": -0.06272868964785694,
          "title": "Room dividers",
          "text": "Can be used to separate room 1 and room 2."
        },
        {
          "yaw": 2.285759906543354,
          "pitch": 0.02085412122673347,
          "title": "Store Cupboard",
          "text": ""
        }
      ]
    },
    {
      "id": "7-entrance-well",
      "name": "Entrance Lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.19415315342657813,
          "pitch": -0.013487220234784658,
          "rotation": 0,
          "target": "0-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-ground-floor-stairwell",
      "name": "Ground Floor Stairwell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.401826186544744,
        "pitch": 0.12030730855601135,
        "fov": 1.513843149153066
      },
      "linkHotspots": [
        {
          "yaw": -2.128272849742757,
          "pitch": 0.04063135333742274,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": 2.578386081860783,
          "pitch": -0.1377334862806201,
          "rotation": 0,
          "target": "23-1st-floor-stairwell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-plant-room",
      "name": "Plant Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.2624548256092183,
        "pitch": 0.09028485705777811,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.5123371606069149,
          "pitch": -0.1284563004071746,
          "rotation": 0,
          "target": "11-office-corridor-right"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.0424424834022226,
          "pitch": -0.15059561565162838,
          "title": "Pipes and Wires",
          "text": "The nerve centre of the building"
        }
      ]
    },
    {
      "id": "10-staff-office",
      "name": "Staff Office",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -2.4366228281865823,
        "pitch": 0.2643016233794011,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.7049921626366302,
          "pitch": 0.016757884618934682,
          "rotation": 0,
          "target": "11-office-corridor-right"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.4115358887912244,
          "pitch": 0.4282902158228623,
          "title": "Staff office",
          "text": "Hot desks for staff team"
        }
      ]
    },
    {
      "id": "11-office-corridor-right",
      "name": "Office Corridor Right",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.6296294063381067,
        "pitch": -0.11949466375294726,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 1.5154444551425428,
          "pitch": -0.45749602614872487,
          "rotation": 0,
          "target": "9-plant-room"
        },
        {
          "yaw": 2.7942994831876895,
          "pitch": -0.38860136246373855,
          "rotation": 0,
          "target": "10-staff-office"
        },
        {
          "yaw": -0.46121513597926267,
          "pitch": -0.0032491689494520415,
          "rotation": 0,
          "target": "16-office-corridor-centre"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.4402883144698038,
          "pitch": -0.512015772086075,
          "title": "Church Office",
          "text": "Photo not available"
        }
      ]
    },
    {
      "id": "12-meeting-room",
      "name": "Counselling Room – Room 8",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 3.075656675399939,
        "pitch": 0.20343945807093178,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.36279666616623274,
          "pitch": -0.16346127625511642,
          "rotation": 0,
          "target": "16-office-corridor-centre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-clergy-office",
      "name": "Clergy Office",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.77507351067098,
        "pitch": 0.2097795208107378,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -1.3960955146051468,
          "pitch": -0.12303299495839504,
          "rotation": 0,
          "target": "15-office-corridor-left"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-room-7",
      "name": "Room 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.5397489737130883,
        "pitch": 0.14057977859932436,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -1.8411119465265529,
          "pitch": -0.07667880198638954,
          "rotation": 0,
          "target": "15-office-corridor-left"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-office-corridor-left",
      "name": "Office Corridor Left",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.7485523236331453,
        "pitch": -0.023898932750569202,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.3395697410118981,
          "pitch": -0.3601015886404344,
          "rotation": 0,
          "target": "14-room-7"
        },
        {
          "yaw": 0.84680107400888,
          "pitch": -0.2780805738629901,
          "rotation": 0,
          "target": "13-clergy-office"
        },
        {
          "yaw": 1.551097035584915,
          "pitch": 0.04506426977645539,
          "rotation": 0,
          "target": "16-office-corridor-centre"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.5204824197627715,
          "pitch": -0.05621505889442702,
          "title": "Rear Exit",
          "text": "Access down steps to car park."
        }
      ]
    },
    {
      "id": "16-office-corridor-centre",
      "name": "Office Corridor Centre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7160319369765684,
          "pitch": -0.1881146564279348,
          "rotation": 0,
          "target": "12-meeting-room"
        },
        {
          "yaw": 1.7071135523535368,
          "pitch": -0.10126759910271765,
          "rotation": 0,
          "target": "11-office-corridor-right"
        },
        {
          "yaw": -3.0420350801099403,
          "pitch": -0.2303260328982084,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        },
        {
          "yaw": -1.490575172129578,
          "pitch": -0.035345957109036874,
          "rotation": 0,
          "target": "15-office-corridor-left"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.8109090134366337,
          "pitch": -0.17213147268236284,
          "title": "Toilet",
          "text": ""
        },
        {
          "yaw": -1.0861628479739203,
          "pitch": -0.23309530651085453,
          "title": "Store Cupboard",
          "text": ""
        }
      ]
    },
    {
      "id": "17-upstairs-kitchen",
      "name": "Upstairs Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.859089842926096,
        "pitch": 0.0955957310023674,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 2.2468656784682324,
          "pitch": -0.010252096867114702,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-room-6",
      "name": "Room 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.901125067759472,
        "pitch": 0.13277184861439117,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 2.2566650073679586,
          "pitch": -0.030466856575831258,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        },
        {
          "yaw": -3.097183435484924,
          "pitch": 0.05358382244610205,
          "rotation": 0,
          "target": "19-room-5"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.2737251386088086,
          "pitch": -0.09887298486388474,
          "title": "Store Cupboard",
          "text": ""
        }
      ]
    },
    {
      "id": "19-room-5",
      "name": "Room 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -2.6418628877566803,
        "pitch": 0.07588498143804578,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -3.070344517500848,
          "pitch": 0.005430616774418695,
          "rotation": 0,
          "target": "18-room-6"
        },
        {
          "yaw": -2.1152898644918796,
          "pitch": -0.04612366477889118,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.7567673568220172,
          "pitch": -0.08237811475773427,
          "title": "Store Cupboard",
          "text": ""
        },
        {
          "yaw": 2.4718010258047016,
          "pitch": -0.0818169029892708,
          "title": "Room Dividers",
          "text": "Creating two smaller meeting rooms in room 5 and 6."
        }
      ]
    },
    {
      "id": "20-counselling-room",
      "name": "Counselling Room – Room 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.4801630103674857,
        "pitch": 0.00834226135827798,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.7674156497463045,
          "pitch": -0.05326299812920077,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-room-3",
      "name": "Room 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6767858861162939,
          "pitch": -0.07337059157910275,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.15164033157071977,
          "pitch": -0.0792755220919652,
          "title": "Stained Glass Window",
          "text": "Our beautiful stained glass window designed by local artist Sarah Galloway."
        }
      ]
    },
    {
      "id": "22-1st-floor-foyer",
      "name": "1st Floor Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.941849416972662,
        "pitch": 0.0610750503626214,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.040682615695891045,
          "pitch": -0.184321281540603,
          "rotation": 0,
          "target": "23-1st-floor-stairwell"
        },
        {
          "yaw": -1.2261368723100752,
          "pitch": -0.08671158433696036,
          "rotation": 0,
          "target": "21-room-3"
        },
        {
          "yaw": 0.5205360328729576,
          "pitch": -0.15859101529186326,
          "rotation": 0,
          "target": "20-counselling-room"
        },
        {
          "yaw": 1.2167241708231398,
          "pitch": -0.1297056273362056,
          "rotation": 0,
          "target": "19-room-5"
        },
        {
          "yaw": 1.6831039523457498,
          "pitch": -0.12053327819435111,
          "rotation": 0,
          "target": "18-room-6"
        },
        {
          "yaw": -3.0330016029065447,
          "pitch": -0.0445930048221399,
          "rotation": 0,
          "target": "16-office-corridor-centre"
        },
        {
          "yaw": -2.8692589451165755,
          "pitch": -0.04705197022392227,
          "rotation": 0,
          "target": "17-upstairs-kitchen"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.435164437088172,
          "pitch": -0.21128655490573678,
          "title": "Accessible toilet and baby change.",
          "text": ""
        },
        {
          "yaw": -0.8927936882244225,
          "pitch": -0.11610990154599676,
          "title": "Lift to all floors",
          "text": ""
        },
        {
          "yaw": -2.6307247690221693,
          "pitch": -0.05810513367227799,
          "title": "Church Office",
          "text": "for church enquiries"
        }
      ]
    },
    {
      "id": "23-1st-floor-stairwell",
      "name": "1st Floor Stairwell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 1.0355911565367002,
        "pitch": 0.15924944957452603,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 1.3316809469619386,
          "pitch": -0.041339468574966176,
          "rotation": 0,
          "target": "22-1st-floor-foyer"
        },
        {
          "yaw": -3.050583166541891,
          "pitch": 0.44259461486693574,
          "rotation": 0,
          "target": "8-ground-floor-stairwell"
        },
        {
          "yaw": -2.525122309533117,
          "pitch": -0.12950665632581781,
          "rotation": 0,
          "target": "24-2nd-floor-stairwell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-2nd-floor-stairwell",
      "name": "2nd Floor Stairwell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.9508902527847738,
        "pitch": 0.023849359278319326,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 3.0146625275689765,
          "pitch": 0.28137927860561973,
          "rotation": 0,
          "target": "23-1st-floor-stairwell"
        },
        {
          "yaw": -1.3332196796251843,
          "pitch": -0.23624810339717328,
          "rotation": 0,
          "target": "25-2nd-floor-connecting-corridor"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.0744961079436113,
          "pitch": -0.3337616578944562,
          "title": "Store Room",
          "text": "Children and Youth"
        }
      ]
    },
    {
      "id": "25-2nd-floor-connecting-corridor",
      "name": "2nd Floor Connecting Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.288320574837008,
        "pitch": 0.06107505036262495,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": 0.2842796124540392,
          "pitch": -0.3089927951293525,
          "rotation": 0,
          "target": "24-2nd-floor-stairwell"
        },
        {
          "yaw": 2.937459486915759,
          "pitch": -0.2340986464229502,
          "rotation": 0,
          "target": "26-youth-lounge-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.9397286162911609,
          "pitch": -0.28158040611054247,
          "title": "Lift&nbsp;",
          "text": "Access to all floors"
        },
        {
          "yaw": 2.2739263721246834,
          "pitch": -0.3451077086981176,
          "title": "Accessible toilet and baby change",
          "text": ""
        }
      ]
    },
    {
      "id": "26-youth-lounge-",
      "name": "Youth Lounge – Room 9",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -2.4783675378319643,
        "pitch": 0.23633389053361498,
        "fov": 1.4126924692571101
      },
      "linkHotspots": [
        {
          "yaw": -0.2767130924259362,
          "pitch": -0.016632834496995486,
          "rotation": 0,
          "target": "25-2nd-floor-connecting-corridor"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.461053783761315,
          "pitch": 0.3046339861950429,
          "title": "Youth Lounge",
          "text": "Space for our young people to chill out and explore life's big questions."
        },
        {
          "yaw": -0.9456748457519915,
          "pitch": 0.1636947769826378,
          "title": "Store Cupboards",
          "text": "Every corner of the building has a purpose."
        }
      ]
    }
  ],
  "name": "St Thomas Centre",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
