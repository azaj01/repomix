window.BENCHMARK_DATA = {
  "lastUpdate": 1797015958344,
  "repoUrl": "https://github.com/azaj01/repomix",
  "entries": {
    "Repomix Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e1fc1a4951a3c18780c94802159137797a61343",
          "message": "Merge pull request #1349 from yamadashy/fix/perf-benchmark-no-cancel\n\nfix(ci): Disable cancel-in-progress for perf benchmark",
          "timestamp": "2026-03-29T00:36:26+09:00",
          "tree_id": "d16f9e864be9c3f932098d3248103a25b820c5cf",
          "url": "https://github.com/azaj01/repomix/commit/3e1fc1a4951a3c18780c94802159137797a61343"
        },
        "date": 1774742234163,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1483,
            "range": "±89",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1472ms, Q3: 1561ms\nAll times: 1445, 1446, 1450, 1454, 1459, 1461, 1465, 1472, 1475, 1475, 1475, 1476, 1478, 1481, 1483, 1483, 1483, 1495, 1496, 1507, 1510, 1543, 1561, 1569, 1569, 1597, 1692, 1957, 1970, 2005ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2677,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2668ms, Q3: 2687ms\nAll times: 2653, 2656, 2663, 2663, 2666, 2668, 2670, 2671, 2672, 2672, 2677, 2678, 2682, 2683, 2684, 2687, 2689, 2694, 2699, 2705ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 3248,
            "range": "±240",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3221ms, Q3: 3461ms\nAll times: 3189, 3193, 3205, 3210, 3216, 3221, 3228, 3228, 3234, 3234, 3248, 3260, 3336, 3389, 3408, 3461, 3516, 3568, 3732, 4493ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6dc0b0d446074771f9a1f1f7e2cffbac470dc137",
          "message": "Merge pull request #1497 from yamadashy/refactor/website-server-valibot\n\nrefactor(server): Migrate request validation from zod to valibot",
          "timestamp": "2026-04-19T22:46:59+09:00",
          "tree_id": "189208a3ecb34e596c518fe9bedd60c7d1f9305c",
          "url": "https://github.com/azaj01/repomix/commit/6dc0b0d446074771f9a1f1f7e2cffbac470dc137"
        },
        "date": 1776938711751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 922,
            "range": "±112",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 888ms, Q3: 1000ms\nAll times: 866, 872, 876, 879, 879, 881, 881, 888, 892, 896, 901, 907, 911, 913, 915, 922, 927, 931, 936, 942, 943, 954, 1000, 1019, 1046, 1058, 1067, 1134, 1191, 1442ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1563,
            "range": "±36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1545ms, Q3: 1581ms\nAll times: 1527, 1534, 1538, 1539, 1544, 1545, 1547, 1552, 1555, 1557, 1563, 1564, 1566, 1573, 1579, 1581, 1586, 1589, 1607, 1607ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2065,
            "range": "±64",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2041ms, Q3: 2105ms\nAll times: 1977, 1999, 2013, 2026, 2037, 2041, 2047, 2053, 2059, 2062, 2065, 2075, 2082, 2097, 2100, 2105, 2153, 2305, 2305, 2389ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc69dcc31357d5db934f67ceaff4150f67e4735c",
          "message": "Merge pull request #1622 from Samsen879/fix-ignore-gitignore-conflict\n\nfix(file): keep ignored .gitignore rules active",
          "timestamp": "2026-06-08T00:33:17+09:00",
          "tree_id": "0f9a330968372237c5335d0717c3b2158eb81bbe",
          "url": "https://github.com/azaj01/repomix/commit/fc69dcc31357d5db934f67ceaff4150f67e4735c"
        },
        "date": 1781251073501,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 970,
            "range": "±101",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 939ms, Q3: 1040ms\nAll times: 827, 827, 880, 900, 910, 918, 925, 939, 939, 942, 952, 959, 961, 962, 968, 970, 980, 987, 999, 1006, 1021, 1021, 1040, 1054, 1110, 1130, 1134, 1180, 1286, 1381ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 861,
            "range": "±10",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 857ms, Q3: 867ms\nAll times: 831, 839, 850, 851, 853, 857, 857, 858, 858, 860, 861, 861, 864, 865, 866, 867, 876, 877, 878, 891ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1185,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1173ms, Q3: 1192ms\nAll times: 1120, 1152, 1160, 1161, 1168, 1173, 1175, 1180, 1181, 1181, 1185, 1186, 1187, 1187, 1189, 1192, 1195, 1197, 1202, 1274ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b921db74351fd9185897a641a8f39c0b82de7fcb",
          "message": "Merge pull request #1763 from yamadashy/renovate/github-actions-non-major-dependencies\n\nchore(deps): update anthropics/claude-code-action action to v1.0.178",
          "timestamp": "2026-07-26T16:51:54+09:00",
          "tree_id": "2f91e0f2b062477275c0204b77d7f9674b94df37",
          "url": "https://github.com/azaj01/repomix/commit/b921db74351fd9185897a641a8f39c0b82de7fcb"
        },
        "date": 1785186569611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 849,
            "range": "±253",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 706ms, Q3: 959ms\nAll times: 595, 610, 610, 611, 616, 677, 689, 706, 745, 795, 796, 822, 827, 829, 843, 849, 853, 879, 882, 890, 892, 910, 959, 986, 995, 1020, 1050, 1061, 1208, 1250ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 955,
            "range": "±86",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 927ms, Q3: 1013ms\nAll times: 906, 914, 921, 926, 926, 927, 941, 945, 948, 950, 955, 962, 969, 972, 997, 1013, 1014, 1054, 1107, 1107ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1404,
            "range": "±155",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1280ms, Q3: 1435ms\nAll times: 1262, 1266, 1267, 1271, 1276, 1280, 1300, 1323, 1356, 1366, 1404, 1410, 1411, 1415, 1428, 1435, 1438, 1445, 1509, 1541ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3fe3447785acc51a44cc07dc25d52f7c65e71192",
          "message": "Merge pull request #1897 from yamadashy/ci/jev-pr-labeler\n\nci(labeler): label new pull requests with Jev",
          "timestamp": "2026-09-23T19:13:33+09:00",
          "tree_id": "075f95ac1969101acc0cec9fcb1994dfbbb0d9fa",
          "url": "https://github.com/azaj01/repomix/commit/3fe3447785acc51a44cc07dc25d52f7c65e71192"
        },
        "date": 1790240095081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 584,
            "range": "±59",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 572ms, Q3: 631ms\nAll times: 549, 556, 559, 562, 567, 567, 569, 572, 573, 573, 573, 575, 575, 576, 576, 584, 584, 585, 585, 586, 590, 623, 631, 633, 635, 635, 644, 647, 655, 693ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 788,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 785ms, Q3: 803ms\nAll times: 765, 776, 779, 781, 783, 785, 786, 787, 787, 788, 788, 791, 798, 800, 802, 803, 803, 805, 884, 902ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1223,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1218ms, Q3: 1231ms\nAll times: 1200, 1201, 1207, 1210, 1211, 1218, 1219, 1221, 1221, 1223, 1223, 1224, 1225, 1225, 1228, 1231, 1233, 1236, 1236, 1269ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a835271f41701245ee24b3c8ba162c5abb3d6f12",
          "message": "Merge pull request #1912 from plox-sumit/fix/css-url-not-a-comment\n\nfix(core): Keep unquoted URLs when removing CSS comments",
          "timestamp": "2026-10-26T00:46:24+09:00",
          "tree_id": "fd64bb51e822dc842be1218667d7a55f4a3bd732",
          "url": "https://github.com/azaj01/repomix/commit/a835271f41701245ee24b3c8ba162c5abb3d6f12"
        },
        "date": 1793031054499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (Linux)",
            "value": 992,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 983ms, Q3: 1000ms\nAll times: 964, 978, 979, 982, 983, 983, 984, 989, 990, 991, 992, 995, 996, 998, 999, 1000, 1001, 1007, 1009, 1016ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1393,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1381ms, Q3: 1416ms\nAll times: 1364, 1374, 1376, 1379, 1381, 1381, 1382, 1388, 1391, 1392, 1393, 1407, 1409, 1409, 1411, 1416, 1417, 1423, 1444, 1484ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "597d8773d6e8dd21203df1da02b9f17b957a4dd9",
          "message": "Merge pull request #2103 from yamadashy/dependabot/npm_and_yarn/website/client/npm_and_yarn-9f0afab319\n\nbuild(deps): Bump the npm_and_yarn group across 1 directory with 2 updates",
          "timestamp": "2026-12-06T17:27:46+09:00",
          "tree_id": "788e10f94a8283f0e4f3e781b10928f62da3d971",
          "url": "https://github.com/azaj01/repomix/commit/597d8773d6e8dd21203df1da02b9f17b957a4dd9"
        },
        "date": 1797015958051,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (Linux)",
            "value": 481,
            "range": "±8",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 477ms, Q3: 485ms\nAll times: 469, 474, 476, 477, 477, 477, 478, 478, 480, 480, 481, 483, 483, 483, 484, 485, 486, 486, 487, 491ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 580,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 574ms, Q3: 591ms\nAll times: 549, 563, 565, 567, 567, 574, 574, 577, 578, 580, 580, 584, 588, 589, 590, 591, 599, 605, 609, 681ms"
          }
        ]
      }
    ]
  }
}