# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-08 creates one QA Worker and checks the final list state
- Location: tests/sca/seller/worker/worker.spec.ts:490:1

# Error details

```
Error: Visible success feedback after Worker Save

expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - generic [ref=f5e3]:
      - generic [ref=f5e4]:
        - list [ref=f5e6]:
          - listitem [ref=f5e7]:
            - generic [ref=f5e8]: 
          - listitem [ref=f5e10]:
            - link [ref=f5e11] [cursor=pointer]:
              - /url: /
        - generic [ref=f5e13] [cursor=pointer]: Click for More Quick Links
      - generic [ref=f5e14]:
        - generic [ref=f5e15]:
          - generic [ref=f5e16]: "Platinum: $1,326 ( +55 ) | Palladium: $909 ( +56 ) | Rhodium: $7,950 ( +0 )"
          - generic [ref=f5e17]: Click Here for Previous Prices
        - list [ref=f5e19]:
          - listitem [ref=f5e20]:
            - link [ref=f5e21] [cursor=pointer]:
              - /url: /dashboard
          - listitem [ref=f5e23]: QA-Jomar
          - listitem [ref=f5e24]:
            - generic [ref=f5e25]: 
    - generic [ref=f5e27]:
      - list [ref=f5e29]:
        - listitem [ref=f5e30] [cursor=pointer]:
          - link "Dashboard" [ref=f5e31]:
            - /url: /dashboard
        - listitem [ref=f5e36] [cursor=pointer]:
          - link "Marketplace" [ref=f5e37]:
            - /url: /mp/marketplace
        - listitem [ref=f5e42] [cursor=pointer]:
          - link "Create a LOT" [ref=f5e43]:
            - /url: /create_lot
        - listitem [ref=f5e48] [cursor=pointer]:
          - link "View My LOTS" [ref=f5e49]:
            - /url: /edit_lot
        - listitem [ref=f5e54] [cursor=pointer]:
          - generic [ref=f5e55]: LOT Documents
        - listitem [ref=f5e60] [cursor=pointer]:
          - link "View Buyer Bids" [ref=f5e61]:
            - /url: /bids
        - listitem [ref=f5e66] [cursor=pointer]:
          - generic [ref=f5e67]: View Specific Box#
        - listitem [ref=f5e72] [cursor=pointer]:
          - generic [ref=f5e73]: View Boxes
        - listitem
        - listitem [ref=f5e81] [cursor=pointer]:
          - generic [ref=f5e82]: Box Audit
        - listitem [ref=f5e87] [cursor=pointer]:
          - generic [ref=f5e88]: Create a Box
        - listitem [ref=f5e93] [cursor=pointer]:
          - generic [ref=f5e94]: Delete a Unit/Box
        - listitem [ref=f5e99] [cursor=pointer]:
          - generic [ref=f5e100]: Seller Reports
        - listitem
        - listitem [ref=f5e108] [cursor=pointer]:
          - generic [ref=f5e109]: Recent Comments
        - listitem [ref=f5e114] [cursor=pointer]:
          - link "Add/Edit Yard Info" [ref=f5e115]:
            - /url: /edit_yard
        - listitem [ref=f5e120] [cursor=pointer]:
          - link "Edit Workers" [ref=f5e121]:
            - /url: ""
        - listitem [ref=f5e126] [cursor=pointer]:
          - generic [ref=f5e127]: Sign Out
      - generic [ref=f5e132]:
        - generic [ref=f5e133]:
          - generic [ref=f5e134]:
            - text: Current Worker List
            - link "Add Worker":
              - /url: /add_worker
              - button "Add Worker" [ref=f5e135] [cursor=pointer]
            - link "View Deactivated Accounts":
              - /url: /deac_worker
              - button "View Deactivated Accounts" [ref=f5e136] [cursor=pointer]
          - generic [ref=f5e138]:
            - list [ref=f5e140]:
              - listitem [ref=f5e141]: "#"
              - listitem [ref=f5e142]: Last Name
              - listitem [ref=f5e143]: First Name
              - listitem [ref=f5e144]: User Name
              - listitem [ref=f5e145]: Email
              - listitem [ref=f5e146]: Mobile Number
              - listitem [ref=f5e147]: Action
            - generic [ref=f5e148]:
              - list [ref=f5e150]:
                - listitem [ref=f5e151]: "1"
                - listitem [ref=f5e152]: Cerrado
                - listitem [ref=f5e153]: Jomar
                - listitem [ref=f5e154]: QA-Jomar-Worker
                - listitem [ref=f5e155]: jomartest222@gmail.com
                - listitem [ref=f5e156]:
                  - textbox [ref=f5e157]: 434 534 5345
                - listitem [ref=f5e158]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e159] [cursor=pointer]:
                    - /url: /workerEdit_pw/2227
              - list [ref=f5e162]:
                - listitem [ref=f5e163]: "2"
                - listitem [ref=f5e164]: Tulfo
                - listitem [ref=f5e165]: Joanna
                - listitem [ref=f5e166]: QA-Jomar-Jo
                - listitem [ref=f5e167]: Joanna@scrapcatadmin.com
                - listitem [ref=f5e168]:
                  - textbox [ref=f5e169]: 435 345 3453
                - listitem [ref=f5e170]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e171] [cursor=pointer]:
                    - /url: /workerEdit_pw/2471
              - list [ref=f5e174]:
                - listitem [ref=f5e175]: "3"
                - listitem [ref=f5e176]: test-lastanme
                - listitem [ref=f5e177]: test-lastname
                - listitem [ref=f5e178]: QA-Jomar-test-worker12345
                - listitem [ref=f5e179]: test12344444555@gmail.com
                - listitem [ref=f5e180]:
                  - textbox [ref=f5e181]: 123 123 1231
                - listitem [ref=f5e182]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e183] [cursor=pointer]:
                    - /url: /workerEdit_pw/2500
              - list [ref=f5e186]:
                - listitem [ref=f5e187]: "4"
                - listitem [ref=f5e188]: Validation
                - listitem [ref=f5e189]: QATest
                - listitem [ref=f5e190]: QA-Jomar-qamxsg5g40bj1o
                - listitem [ref=f5e191]: qa.worker.mxsg5g40bj1o@example.com
                - listitem [ref=f5e192]:
                  - textbox [ref=f5e193]: 202 555 0147
                - listitem [ref=f5e194]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e195] [cursor=pointer]:
                    - /url: /workerEdit_pw/2501
              - list [ref=f5e198]:
                - listitem [ref=f5e199]: "5"
                - listitem [ref=f5e200]: Duplicate
                - listitem [ref=f5e201]: QATest
                - listitem [ref=f5e202]: QA-Jomar-qamxsg5g40bj1z
                - listitem [ref=f5e203]: qa.worker.dupe.mxsg8bzt@example.com
                - listitem [ref=f5e204]:
                  - textbox [ref=f5e205]: 202 555 0148
                - listitem [ref=f5e206]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e207] [cursor=pointer]:
                    - /url: /workerEdit_pw/2502
              - list [ref=f5e210]:
                - listitem [ref=f5e211]: "6"
                - listitem [ref=f5e212]: "null"
                - listitem [ref=f5e213]: QaFirst
                - listitem [ref=f5e214]: QA-Jomar-Q1095756
                - listitem [ref=f5e215]: qa.worker.validation.109575.6@example.com
                - listitem [ref=f5e216]:
                  - textbox [ref=f5e217]: 202 555 0147
                - listitem [ref=f5e218]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e219] [cursor=pointer]:
                    - /url: /workerEdit_pw/2503
              - list [ref=f5e222]:
                - listitem [ref=f5e223]: "7"
                - listitem [ref=f5e224]: QaLast
                - listitem [ref=f5e225]: "null"
                - listitem [ref=f5e226]: QA-Jomar-Q1095757
                - listitem [ref=f5e227]: qa.worker.validation.109575.7@example.com
                - listitem [ref=f5e228]:
                  - textbox [ref=f5e229]: 202 555 0147
                - listitem [ref=f5e230]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e231] [cursor=pointer]:
                    - /url: /workerEdit_pw/2504
              - list [ref=f5e234]:
                - listitem [ref=f5e235]: "8"
                - listitem [ref=f5e236]: QaLast
                - listitem [ref=f5e237]: QaFirst
                - listitem [ref=f5e238]: QA-Jomar-Q10957510
                - listitem [ref=f5e239]: qa.worker.validation.109575.10@example.com
                - listitem [ref=f5e240]:
                  - textbox [ref=f5e241]: 202 555 0147
                - listitem [ref=f5e242]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e243] [cursor=pointer]:
                    - /url: /workerEdit_pw/2505
              - list [ref=f5e246]:
                - listitem [ref=f5e247]: "9"
                - listitem [ref=f5e248]: QaLast
                - listitem [ref=f5e249]: QaFirst
                - listitem [ref=f5e250]: QA-Jomar-E1475424
                - listitem [ref=f5e251]: qa+tag@example.com
                - listitem [ref=f5e252]:
                  - textbox [ref=f5e253]: 202 555 0147
                - listitem [ref=f5e254]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e255] [cursor=pointer]:
                    - /url: /workerEdit_pw/2506
              - list [ref=f5e258]:
                - listitem [ref=f5e259]: "10"
                - listitem [ref=f5e260]: QaLast
                - listitem [ref=f5e261]: QaFirst
                - listitem [ref=f5e262]: QA-Jomar-E1980364
                - listitem [ref=f5e263]: qa+tag198036@example.com
                - listitem [ref=f5e264]:
                  - textbox [ref=f5e265]: 202 555 0147
                - listitem [ref=f5e266]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e267] [cursor=pointer]:
                    - /url: /workerEdit_pw/2507
              - list [ref=f5e270]:
                - listitem [ref=f5e271]: "11"
                - listitem [ref=f5e272]: QaLast
                - listitem [ref=f5e273]: QaFirst
                - listitem [ref=f5e274]: QA-Jomar-E1980365
                - listitem [ref=f5e275]: qa.worker.validation.198036.5@example.com
                - listitem [ref=f5e276]:
                  - textbox [ref=f5e277]: 202 555 014
                - listitem [ref=f5e278]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e279] [cursor=pointer]:
                    - /url: /workerEdit_pw/2508
              - list [ref=f5e282]:
                - listitem [ref=f5e283]: "12"
                - listitem [ref=f5e284]: QaLast
                - listitem [ref=f5e285]: QaFirst
                - listitem [ref=f5e286]: QA-Jomar-E1980366
                - listitem [ref=f5e287]: qa.worker.validation.198036.6@example.com
                - listitem [ref=f5e288]:
                  - textbox [ref=f5e289]: 202 555 0147
                - listitem [ref=f5e290]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e291] [cursor=pointer]:
                    - /url: /workerEdit_pw/2509
              - list [ref=f5e294]:
                - listitem [ref=f5e295]: "13"
                - listitem [ref=f5e296]: QaLast
                - listitem [ref=f5e297]: QaFirst
                - listitem [ref=f5e298]: QA-Jomar-E1980367
                - listitem [ref=f5e299]: qa.worker.validation.198036.7@example.com
                - listitem [ref=f5e300]:
                  - textbox [ref=f5e301]: 120 255 5014
                - listitem [ref=f5e302]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e303] [cursor=pointer]:
                    - /url: /workerEdit_pw/2510
              - list [ref=f5e306]:
                - listitem [ref=f5e307]: "14"
                - listitem [ref=f5e308]: QaLast
                - listitem [ref=f5e309]: QaFirst
                - listitem [ref=f5e310]: QA-Jomar-E1980368
                - listitem [ref=f5e311]: qa.worker.validation.198036.8@example.com
                - listitem [ref=f5e312]:
                  - textbox [ref=f5e313]: 202 555 0147
                - listitem [ref=f5e314]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e315] [cursor=pointer]:
                    - /url: /workerEdit_pw/2511
              - list [ref=f5e318]:
                - listitem [ref=f5e319]: "15"
                - listitem [ref=f5e320]: QaLast
                - listitem [ref=f5e321]: QaFirst
                - listitem [ref=f5e322]: QA-Jomar-E1980369
                - listitem [ref=f5e323]: qa.worker.validation.198036.9@example.com
                - listitem [ref=f5e324]:
                  - textbox [ref=f5e325]: 202 550 147
                - listitem [ref=f5e326]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e327] [cursor=pointer]:
                    - /url: /workerEdit_pw/2512
              - list [ref=f5e330]:
                - listitem [ref=f5e331]: "16"
                - listitem [ref=f5e332]: QaLast
                - listitem [ref=f5e333]: QaFirst
                - listitem [ref=f5e334]: QA-Jomar-E19803610
                - listitem [ref=f5e335]: qa.worker.validation.198036.10@example.com
                - listitem [ref=f5e336]:
                  - textbox [ref=f5e337]: 202 555 017
                - listitem [ref=f5e338]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e339] [cursor=pointer]:
                    - /url: /workerEdit_pw/2513
              - list [ref=f5e342]:
                - listitem [ref=f5e343]: "17"
                - listitem [ref=f5e344]: QaLast
                - listitem [ref=f5e345]: QaFirst
                - listitem [ref=f5e346]: QA-Jomar-a
                - listitem [ref=f5e347]: qa.worker.validation.u.248902.1@example.com
                - listitem [ref=f5e348]:
                  - textbox [ref=f5e349]: 202 555 0147
                - listitem [ref=f5e350]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e351] [cursor=pointer]:
                    - /url: /workerEdit_pw/2514
              - list [ref=f5e354]:
                - listitem [ref=f5e355]: "18"
                - listitem [ref=f5e356]: QaLast
                - listitem [ref=f5e357]: QaFirst
                - listitem [ref=f5e358]: QA-Jomar-ab
                - listitem [ref=f5e359]: qa.worker.validation.u.248902.2@example.com
                - listitem [ref=f5e360]:
                  - textbox [ref=f5e361]: 202 555 0147
                - listitem [ref=f5e362]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e363] [cursor=pointer]:
                    - /url: /workerEdit_pw/2515
              - list [ref=f5e366]:
                - listitem [ref=f5e367]: "19"
                - listitem [ref=f5e368]: QaLast
                - listitem [ref=f5e369]: QaFirst
                - listitem [ref=f5e370]: QA-Jomar-abc
                - listitem [ref=f5e371]: qa.worker.validation.u.248902.3@example.com
                - listitem [ref=f5e372]:
                  - textbox [ref=f5e373]: 202 555 0147
                - listitem [ref=f5e374]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e375] [cursor=pointer]:
                    - /url: /workerEdit_pw/2516
              - list [ref=f5e378]:
                - listitem [ref=f5e379]: "20"
                - listitem [ref=f5e380]: QaLast
                - listitem [ref=f5e381]: QaFirst
                - listitem [ref=f5e382]: QA-Jomar-abcd
                - listitem [ref=f5e383]: qa.worker.validation.u.248902.4@example.com
                - listitem [ref=f5e384]:
                  - textbox [ref=f5e385]: 202 555 0147
                - listitem [ref=f5e386]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e387] [cursor=pointer]:
                    - /url: /workerEdit_pw/2517
              - list [ref=f5e390]:
                - listitem [ref=f5e391]: "21"
                - listitem [ref=f5e392]: QaLast
                - listitem [ref=f5e393]: QaFirst
                - listitem [ref=f5e394]: QA-Jomar-abcdefgh
                - listitem [ref=f5e395]: qa.worker.validation.u.248902.5@example.com
                - listitem [ref=f5e396]:
                  - textbox [ref=f5e397]: 202 555 0147
                - listitem [ref=f5e398]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e399] [cursor=pointer]:
                    - /url: /workerEdit_pw/2518
              - list [ref=f5e402]:
                - listitem [ref=f5e403]: "22"
                - listitem [ref=f5e404]: QaLast
                - listitem [ref=f5e405]: QaFirst
                - listitem [ref=f5e406]: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaa2
                - listitem [ref=f5e407]: qa.worker.validation.u.248902.6@example.com
                - listitem [ref=f5e408]:
                  - textbox [ref=f5e409]: 202 555 0147
                - listitem [ref=f5e410]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e411] [cursor=pointer]:
                    - /url: /workerEdit_pw/2519
              - list [ref=f5e414]:
                - listitem [ref=f5e415]: "23"
                - listitem [ref=f5e416]: QaLast
                - listitem [ref=f5e417]: QaFirst
                - listitem [ref=f5e418]: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                - listitem [ref=f5e419]: qa.worker.validation.u.248902.7@example.com
                - listitem [ref=f5e420]:
                  - textbox [ref=f5e421]: 202 555 0147
                - listitem [ref=f5e422]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e423] [cursor=pointer]:
                    - /url: /workerEdit_pw/2520
              - list [ref=f5e426]:
                - listitem [ref=f5e427]: "24"
                - listitem [ref=f5e428]: QaLast
                - listitem [ref=f5e429]: QaFirst
                - listitem [ref=f5e430]: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                - listitem [ref=f5e431]: qa.worker.validation.u.248902.8@example.com
                - listitem [ref=f5e432]:
                  - textbox [ref=f5e433]: 202 555 0147
                - listitem [ref=f5e434]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e435] [cursor=pointer]:
                    - /url: /workerEdit_pw/2521
              - list [ref=f5e438]:
                - listitem [ref=f5e439]: "25"
                - listitem [ref=f5e440]: QaLast
                - listitem [ref=f5e441]: QaFirst
                - listitem [ref=f5e442]: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                - listitem [ref=f5e443]: qa.worker.validation.u.248902.9@example.com
                - listitem [ref=f5e444]:
                  - textbox [ref=f5e445]: 202 555 0147
                - listitem [ref=f5e446]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e447] [cursor=pointer]:
                    - /url: /workerEdit_pw/2522
              - list [ref=f5e450]:
                - listitem [ref=f5e451]: "26"
                - listitem [ref=f5e452]: QaLast
                - listitem [ref=f5e453]: QaFirst
                - listitem [ref=f5e454]: QA-Jomar-a_b248902
                - listitem [ref=f5e455]: qa.worker.validation.u.248902.10@example.com
                - listitem [ref=f5e456]:
                  - textbox [ref=f5e457]: 202 555 0147
                - listitem [ref=f5e458]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e459] [cursor=pointer]:
                    - /url: /workerEdit_pw/2523
              - list [ref=f5e462]:
                - listitem [ref=f5e463]: "27"
                - listitem [ref=f5e464]: QaLast
                - listitem [ref=f5e465]: QaFirst
                - listitem [ref=f5e466]: QA-Jomar-a.b248902
                - listitem [ref=f5e467]: qa.worker.validation.u.248902.11@example.com
                - listitem [ref=f5e468]:
                  - textbox [ref=f5e469]: 202 555 0147
                - listitem [ref=f5e470]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e471] [cursor=pointer]:
                    - /url: /workerEdit_pw/2524
              - list [ref=f5e474]:
                - listitem [ref=f5e475]: "28"
                - listitem [ref=f5e476]: QaLast
                - listitem [ref=f5e477]: QaFirst
                - listitem [ref=f5e478]: QA-Jomar-a@b248902
                - listitem [ref=f5e479]: qa.worker.validation.u.248902.12@example.com
                - listitem [ref=f5e480]:
                  - textbox [ref=f5e481]: 202 555 0147
                - listitem [ref=f5e482]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e483] [cursor=pointer]:
                    - /url: /workerEdit_pw/2525
              - list [ref=f5e486]:
                - listitem [ref=f5e487]: "29"
                - listitem [ref=f5e488]: QaLast
                - listitem [ref=f5e489]: QaFirst
                - listitem [ref=f5e490]: QA-Jomar-a b248902
                - listitem [ref=f5e491]: qa.worker.validation.u.248902.13@example.com
                - listitem [ref=f5e492]:
                  - textbox [ref=f5e493]: 202 555 0147
                - listitem [ref=f5e494]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e495] [cursor=pointer]:
                    - /url: /workerEdit_pw/2526
              - list [ref=f5e498]:
                - listitem [ref=f5e499]: "30"
                - listitem [ref=f5e500]: QaLast
                - listitem [ref=f5e501]: QaFirst
                - listitem [ref=f5e502]: QA-Jomar-a-b248902
                - listitem [ref=f5e503]: qa.worker.validation.u.248902.14@example.com
                - listitem [ref=f5e504]:
                  - textbox [ref=f5e505]: 202 555 0147
                - listitem [ref=f5e506]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e507] [cursor=pointer]:
                    - /url: /workerEdit_pw/2527
              - list [ref=f5e510]:
                - listitem [ref=f5e511]: "31"
                - listitem [ref=f5e512]: QaLast
                - listitem [ref=f5e513]: QaFirst
                - listitem [ref=f5e514]: QA-Jomar-ébc248902
                - listitem [ref=f5e515]: qa.worker.validation.u.248902.15@example.com
                - listitem [ref=f5e516]:
                  - textbox [ref=f5e517]: 202 555 0147
                - listitem [ref=f5e518]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e519] [cursor=pointer]:
                    - /url: /workerEdit_pw/2528
              - list [ref=f5e522]:
                - listitem [ref=f5e523]: "32"
                - listitem [ref=f5e524]: Mendoza
                - listitem [ref=f5e525]: Casey
                - listitem [ref=f5e526]: QA-Jomar-qame1t0aovk
                - listitem [ref=f5e527]: qa.worker.966df716.qame1t0aovk@example.com
                - listitem [ref=f5e528]:
                  - textbox [ref=f5e529]: 202 555 0140
                - listitem [ref=f5e530]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e531] [cursor=pointer]:
                    - /url: /workerEdit_pw/2529
              - list [ref=f5e534]:
                - listitem [ref=f5e535]: "33"
                - listitem [ref=f5e536]: Rivera
                - listitem [ref=f5e537]: Casey
                - listitem [ref=f5e538]: QA-Jomar-qa081snrcjk
                - listitem [ref=f5e539]: qa.worker.966df716.qa081snrcjk@example.com
                - listitem [ref=f5e540]:
                  - textbox [ref=f5e541]: 202 555 0139
                - listitem [ref=f5e542]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e543] [cursor=pointer]:
                    - /url: /workerEdit_pw/2530
        - generic [ref=f5e545]:
          - list:
            - listitem [ref=f5e546]: S 31 © 2026 ScrapCATapp
  - text:     
```

# Test source

```ts
  443 |   await expect(dialog).toContainText('Username already exists!');
  444 |   const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  445 |   await page.getByRole('button', { name: 'Back' }).click();
  446 |   await page.goto('/edit_worker');
  447 |   await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  448 |   await attachSaveResult(info, capture, { uiFeedback, listCountBefore: countBefore, listCountAfter: countBefore });
  449 |   expect(capture.method).toBe('POST');
  450 |   expect(capture.path).toBe(workerSavePath);
  451 |   expect(capture.requestKeys).toEqual([
  452 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  453 |   ]);
  454 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  455 |   expect(capture.httpStatus).toBe(200);
  456 |   expect(capture.body).toEqual({ Message: 404, Result: 'Username already exists' });
  457 | });
  458 | 
  459 | test('SCA-WORKER-07 rejects a duplicate QA email', async ({ page }, info) => {
  460 |   const data = generatedSaveData(info, 'SCA-WORKER-07');
  461 |   await openWorkerList(page);
  462 |   const fixture = await existingSyntheticWorker(page);
  463 |   const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
  464 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  465 |   await expect(page).toHaveURL(/\/add_worker$/);
  466 |   const username = await fillSaveForm(page, data, undefined, fixture.email);
  467 |   let capture: SaveCapture;
  468 |   try {
  469 |     capture = await saveWithCapture(page, data, username, fixture.email);
  470 |   } finally {
  471 |     await clearSavePassword(page);
  472 |   }
  473 |   const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  474 |   await expect(dialog).toContainText('Email already exists!');
  475 |   const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  476 |   await page.getByRole('button', { name: 'Back' }).click();
  477 |   await page.goto('/edit_worker');
  478 |   await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  479 |   await attachSaveResult(info, capture, { uiFeedback, listCountBefore: countBefore, listCountAfter: countBefore });
  480 |   expect(capture.method).toBe('POST');
  481 |   expect(capture.path).toBe(workerSavePath);
  482 |   expect(capture.requestKeys).toEqual([
  483 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  484 |   ]);
  485 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  486 |   expect(capture.httpStatus).toBe(200);
  487 |   expect(capture.body).toEqual({ Message: 403, Result: 'Email already exists' });
  488 | });
  489 | 
  490 | test('SCA-WORKER-08 creates one QA Worker and checks the final list state', async ({ page }, info) => {
  491 |   const data = generatedSaveData(info, 'SCA-WORKER-08');
  492 |   await openAddWorker(page);
  493 |   const username = await fillSaveForm(page, data);
  494 |   const feedback: string[] = [];
  495 |   await page.exposeFunction('__qaWorkerFeedback', (message: string) => feedback.push(message));
  496 |   await page.evaluate(() => {
  497 |     const report = () => {
  498 |       const callback = (window as typeof window & { __qaWorkerFeedback: (value: string) => void })
  499 |         .__qaWorkerFeedback;
  500 |       for (const element of document.querySelectorAll('.swal2-popup,[role="alert"],[role="status"],.toast')) {
  501 |         const message = (element as HTMLElement).innerText?.trim();
  502 |         if (message) callback(message.slice(0, 200));
  503 |       }
  504 |     };
  505 |     new MutationObserver(report).observe(document.body, { childList: true, subtree: true, characterData: true });
  506 |     report();
  507 |   });
  508 |   let capture: SaveCapture;
  509 |   try {
  510 |     capture = await saveWithCapture(page, data, username, data.email);
  511 |   } finally {
  512 |     await clearSavePassword(page);
  513 |   }
  514 |   await expect(page).toHaveURL(/\/edit_worker$/);
  515 |   const usernameCell = page.getByText(username, { exact: true });
  516 |   await expect(usernameCell).toHaveCount(1);
  517 |   const row = usernameCell.locator('xpath=ancestor::ul[1]');
  518 |   const cells = row.locator(':scope > li');
  519 |   await expect(cells.nth(1)).toHaveText(data.lastName);
  520 |   await expect(cells.nth(2)).toHaveText(data.firstName);
  521 |   await expect(cells.nth(4)).toHaveText(data.email);
  522 |   const displayedMobile = await cells.nth(5).getByRole('textbox').inputValue();
  523 |   expect(displayedMobile.replace(/\D/g, '')).toBe(data.mobile);
  524 |   const editPath = await row.getByRole('link', { name: 'Edit Account' }).getAttribute('href');
  525 |   const successFeedback = [...new Set(feedback)].filter(message => /success|created|added/i.test(message));
  526 |   await attachSaveResult(info, capture, {
  527 |     username, email: data.email, mobile: data.mobile, editPath,
  528 |     listMatches: 1, successFeedback,
  529 |   });
  530 |   const screenshot = path.resolve('projects/sca/screen_shots', data.runId,
  531 |     info.project.name + '-' + info.testId + '-created.png');
  532 |   await mkdir(path.dirname(screenshot), { recursive: true });
  533 |   await page.screenshot({ path: screenshot, style: safeScreenshotStyle, animations: 'disabled' });
  534 |   await info.attach('worker-created-sanitized.png', { path: screenshot, contentType: 'image/png' });
  535 |   expect(capture.method).toBe('POST');
  536 |   expect(capture.path).toBe(workerSavePath);
  537 |   expect(capture.requestKeys).toEqual([
  538 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  539 |   ]);
  540 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  541 |   expect(capture.httpStatus).toBe(200);
  542 |   expect(capture.body).toEqual({ Message: 202, Result: 'Success' });
> 543 |   expect.soft(successFeedback.length, 'Visible success feedback after Worker Save').toBeGreaterThan(0);
      |                                                                                     ^ Error: Visible success feedback after Worker Save
  544 | });
  545 | 
  546 | test('SCA-WORKER-09 email and username input boundaries do not save a worker', async ({ page }, info) => {
  547 |   const data = generatedData(info, 'SCA-WORKER-09');
  548 |   await openAddWorker(page);
  549 |   const writes = recordWorkerWrites(page);
  550 |   const email = page.getByPlaceholder('E-mail Address');
  551 |   const username = page.getByPlaceholder('User Name');
  552 |   const prefix = await username.inputValue();
  553 |   const malformedEmail = data.usernameSuffix + '.invalid';
  554 | 
  555 |   // Email format is checked on Save, so field entry must not create a worker.
  556 |   await email.fill(malformedEmail);
  557 |   await email.press('Tab');
  558 |   await expect(email).toHaveValue(malformedEmail);
  559 |   await expect(email).toHaveAttribute('type', 'text');
  560 | 
  561 |   // The seller prefix is retained when the editable suffix is cleared.
  562 |   await username.fill('');
  563 |   await expect(username).toHaveValue(prefix);
  564 |   await username.fill(prefix + data.usernameSuffix);
  565 |   await username.press('End');
  566 |   await page.keyboard.type(' ');
  567 |   await expect(username).toHaveValue(prefix + data.usernameSuffix);
  568 | 
  569 |   // Pasted text takes a different path from physical keypress filtering.
  570 |   const pastedUsername = prefix + data.usernameSuffix + ' ' + data.caseSeed.toString(36);
  571 |   await username.fill(pastedUsername);
  572 |   await expect(username).toHaveValue(pastedUsername);
  573 |   const longUsername = prefix + data.usernameSuffix.padEnd(255 - prefix.length, 'a');
  574 |   await username.fill(longUsername);
  575 |   await expect(username).toHaveValue(longUsername);
  576 |   await info.attach('worker-input-boundaries.json', {
  577 |     body: Buffer.from(JSON.stringify({
  578 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  579 |       malformedEmail, prefixLength: prefix.length, longUsernameLength: longUsername.length,
  580 |       typedSpaceRejected: true, pastedSpaceRetained: true,
  581 |     }, null, 2)),
  582 |     contentType: 'application/json',
  583 |   });
  584 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  585 | });
  586 | 
  587 | for (const invalid of ['email without at sign', 'whitespace email', 'username prefix only']) {
  588 |   test('SCA-WORKER-09 rejects ' + invalid + ' on Save', async ({ page }, info) => {
  589 |     const data = generatedSaveData(info, 'SCA-WORKER-09-' + invalid);
  590 |     await openAddWorker(page);
  591 |     const writes = recordWorkerWrites(page);
  592 |     await fillSaveForm(page, data);
  593 |     if (invalid === 'email without at sign') {
  594 |       await page.getByPlaceholder('E-mail Address').fill(data.usernameSuffix + '.invalid');
  595 |     } else if (invalid === 'whitespace email') {
  596 |       await page.getByPlaceholder('E-mail Address').fill('   ');
  597 |     } else {
  598 |       await page.getByPlaceholder('User Name').fill('');
  599 |     }
  600 |     const expected = invalid === 'email without at sign' ? 'Username & Email Invalid!'
  601 |       : invalid === 'whitespace email' ? 'Email Invalid!' : 'Username Invalid!';
  602 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  603 |     let uiFeedback = '';
  604 |     try {
  605 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
  606 |       await expect(dialog).toBeVisible();
  607 |       uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  608 |     } finally {
  609 |       await clearSavePassword(page);
  610 |     }
  611 |     await expect(dialog).toContainText(expected);
  612 |     await expect(page).toHaveURL(/\/add_worker$/);
  613 |     expect(writes, 'Invalid input must not call a Worker write API').toEqual([]);
  614 |     await info.attach('worker-invalid-input-result.json', {
  615 |       body: Buffer.from(JSON.stringify({ invalid, uiFeedback, workerWrites: writes })),
  616 |       contentType: 'application/json',
  617 |     });
  618 |   });
  619 | }
  620 | 
  621 | test('SCA-WORKER-10 Mobile Number filters typed non-digits', async ({ page }, info) => {
  622 |   const data = generatedData(info, 'SCA-WORKER-10');
  623 |   await openAddWorker(page);
  624 |   const mobile = page.getByPlaceholder('Mobile Number');
  625 |   const digits = data.mobile.slice(0, 6);
  626 |   const invalidCharacter = ['a', '!', '#'][data.caseSeed % 3];
  627 |   const mixedText = data.mobile.slice(0, 2) + invalidCharacter + data.mobile.slice(2, 4);
  628 |   await mobile.focus();
  629 |   await page.keyboard.type(digits);
  630 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  631 |   await page.keyboard.type(invalidCharacter);
  632 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  633 |   await mobile.fill('');
  634 |   await mobile.focus();
  635 |   await page.keyboard.insertText(mixedText);
  636 |   const inserted = await mobile.inputValue();
  637 |   await info.attach('mobile-input-observation.json', {
  638 |     body: Buffer.from(JSON.stringify({
  639 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  640 |       generatedDigits: digits, controlledInsertedText: mixedText, retainedAfterInsert: inserted,
  641 |       htmlName: await mobile.getAttribute('name'),
  642 |     }, null, 2)),
  643 |     contentType: 'application/json',
```