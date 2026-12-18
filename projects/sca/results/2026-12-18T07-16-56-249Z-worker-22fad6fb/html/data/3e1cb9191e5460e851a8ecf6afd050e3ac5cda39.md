# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-08 creates one QA Worker and checks the final list state
- Location: tests/sca/seller/worker/worker.spec.ts:578:1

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
              - list [ref=f5e546]:
                - listitem [ref=f5e547]: "34"
                - listitem [ref=f5e548]: Mendoza
                - listitem [ref=f5e549]: Riley
                - listitem [ref=f5e550]: QA-Jomar-qaly0oht0wq
                - listitem [ref=f5e551]: qa.worker.966df716.qaly0oht0wq@example.com
                - listitem [ref=f5e552]:
                  - textbox [ref=f5e553]: 202 555 0154
                - listitem [ref=f5e554]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e555] [cursor=pointer]:
                    - /url: /workerEdit_pw/2531
              - list [ref=f5e558]:
                - listitem [ref=f5e559]: "35"
                - listitem [ref=f5e560]: Rivera
                - listitem [ref=f5e561]: Taylor
                - listitem [ref=f5e562]: QA-Jomar-qa0808bmwa4
                - listitem [ref=f5e563]: qa.worker.22fad6fb.qa0808bmwa4@example.com
                - listitem [ref=f5e564]:
                  - textbox [ref=f5e565]: 202 555 0108
                - listitem [ref=f5e566]:
                  - text: Deactivate |
                  - link "Edit Account" [ref=f5e567] [cursor=pointer]:
                    - /url: /workerEdit_pw/2532
        - generic [ref=f5e569]:
          - list:
            - listitem [ref=f5e570]: S 31 © 2026 ScrapCATapp
  - text:     
```

# Test source

```ts
  531 |     const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
  532 |     await page.getByRole('button', { name: 'Add Worker' }).click();
  533 |     await expect(page).toHaveURL(/\/add_worker$/);
  534 |     const prefix = await page.getByPlaceholder('User Name').inputValue();
  535 |     const username = conflict === 'username' ? fixture.username : prefix + data.usernameSuffix;
  536 |     const email = conflict === 'email' ? fixture.email : data.email;
  537 |     const capture = await postDuplicateToApi(page, listResponse, data, username, email);
  538 |     await page.goto('/edit_worker');
  539 |     await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  540 |     await attachSaveResult(info, capture, {
  541 |       validationLayer: 'backend', duplicateField: conflict,
  542 |       listCountBefore: countBefore, listCountAfter: countBefore,
  543 |     });
  544 |     expect(capture.source).toBe('actual');
  545 |     expect(capture.method).toBe('POST');
  546 |     expect(capture.path).toBe(workerSavePath);
  547 |     expect(capture.requestKeys).toEqual([
  548 |       'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  549 |     ]);
  550 |     expect(capture.httpStatus).toBe(200);
  551 |     expect(capture.body).toEqual(expectedBody);
  552 |   });
  553 | 
  554 |   test(caseId + ' UI shows mocked duplicate ' + conflict + ' response', async ({ page }, info) => {
  555 |     const data = generatedSaveData(info, caseId + '-mock');
  556 |     await openAddWorker(page);
  557 |     const username = await fillSaveForm(page, data);
  558 |     let capture: SaveCapture;
  559 |     try {
  560 |       capture = await saveWithMockedResponse(page, data, username, expectedBody);
  561 |     } finally {
  562 |       await clearSavePassword(page);
  563 |     }
  564 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  565 |     await expect(dialog).toContainText(expectedBody.Result + '!');
  566 |     const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  567 |     await attachSaveResult(info, capture, { validationLayer: 'frontend', uiFeedback, mocked: true });
  568 |     expect(capture.source).toBe('mocked');
  569 |     expect(capture.method).toBe('POST');
  570 |     expect(capture.path).toBe(workerSavePath);
  571 |     expect(Object.values(capture.mapping).every(Boolean), 'Safe request mapping').toBe(true);
  572 |     expect(capture.httpStatus).toBe(200);
  573 |     expect(capture.body).toEqual(expectedBody);
  574 |     await expect(page).toHaveURL(/\/add_worker$/);
  575 |   });
  576 | }
  577 | 
  578 | test('SCA-WORKER-08 creates one QA Worker and checks the final list state', async ({ page }, info) => {
  579 |   const data = generatedSaveData(info, 'SCA-WORKER-08');
  580 |   await openAddWorker(page);
  581 |   const username = await fillSaveForm(page, data);
  582 |   const feedback: string[] = [];
  583 |   await page.exposeFunction('__qaWorkerFeedback', (message: string) => feedback.push(message));
  584 |   await page.evaluate(() => {
  585 |     const report = () => {
  586 |       const callback = (window as typeof window & { __qaWorkerFeedback: (value: string) => void })
  587 |         .__qaWorkerFeedback;
  588 |       for (const element of document.querySelectorAll('.swal2-popup,[role="alert"],[role="status"],.toast')) {
  589 |         const message = (element as HTMLElement).innerText?.trim();
  590 |         if (message) callback(message.slice(0, 200));
  591 |       }
  592 |     };
  593 |     new MutationObserver(report).observe(document.body, { childList: true, subtree: true, characterData: true });
  594 |     report();
  595 |   });
  596 |   let capture: SaveCapture;
  597 |   try {
  598 |     capture = await saveWithCapture(page, data, username, data.email);
  599 |   } finally {
  600 |     await clearSavePassword(page);
  601 |   }
  602 |   await expect(page).toHaveURL(/\/edit_worker$/);
  603 |   const usernameCell = page.getByText(username, { exact: true });
  604 |   await expect(usernameCell).toHaveCount(1);
  605 |   const row = usernameCell.locator('xpath=ancestor::ul[1]');
  606 |   const cells = row.locator(':scope > li');
  607 |   await expect(cells.nth(1)).toHaveText(data.lastName);
  608 |   await expect(cells.nth(2)).toHaveText(data.firstName);
  609 |   await expect(cells.nth(4)).toHaveText(data.email);
  610 |   const displayedMobile = await cells.nth(5).getByRole('textbox').inputValue();
  611 |   expect(displayedMobile.replace(/\D/g, '')).toBe(data.mobile);
  612 |   const editPath = await row.getByRole('link', { name: 'Edit Account' }).getAttribute('href');
  613 |   const successFeedback = [...new Set(feedback)].filter(message => /success|created|added/i.test(message));
  614 |   await attachSaveResult(info, capture, {
  615 |     username, email: data.email, mobile: data.mobile, editPath,
  616 |     listMatches: 1, successFeedback,
  617 |   });
  618 |   const screenshot = path.resolve('projects/sca/screen_shots', data.runId,
  619 |     info.project.name + '-' + info.testId + '-created.png');
  620 |   await mkdir(path.dirname(screenshot), { recursive: true });
  621 |   await page.screenshot({ path: screenshot, style: safeScreenshotStyle, animations: 'disabled' });
  622 |   await info.attach('worker-created-sanitized.png', { path: screenshot, contentType: 'image/png' });
  623 |   expect(capture.method).toBe('POST');
  624 |   expect(capture.path).toBe(workerSavePath);
  625 |   expect(capture.requestKeys).toEqual([
  626 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  627 |   ]);
  628 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  629 |   expect(capture.httpStatus).toBe(200);
  630 |   expect(capture.body).toEqual({ Message: 202, Result: 'Success' });
> 631 |   expect.soft(successFeedback.length, 'Visible success feedback after Worker Save').toBeGreaterThan(0);
      |                                                                                     ^ Error: Visible success feedback after Worker Save
  632 | });
  633 | 
  634 | test('SCA-WORKER-09 email and username input boundaries do not save a worker', async ({ page }, info) => {
  635 |   const data = generatedData(info, 'SCA-WORKER-09');
  636 |   await openAddWorker(page);
  637 |   const writes = recordWorkerWrites(page);
  638 |   const email = page.getByPlaceholder('E-mail Address');
  639 |   const username = page.getByPlaceholder('User Name');
  640 |   const prefix = await username.inputValue();
  641 |   const malformedEmail = data.usernameSuffix + '.invalid';
  642 | 
  643 |   // Email format is checked on Save, so field entry must not create a worker.
  644 |   await email.fill(malformedEmail);
  645 |   await email.press('Tab');
  646 |   await expect(email).toHaveValue(malformedEmail);
  647 |   await expect(email).toHaveAttribute('type', 'text');
  648 | 
  649 |   // The seller prefix is retained when the editable suffix is cleared.
  650 |   await username.fill('');
  651 |   await expect(username).toHaveValue(prefix);
  652 |   await username.fill(prefix + data.usernameSuffix);
  653 |   await username.press('End');
  654 |   await page.keyboard.type(' ');
  655 |   await expect(username).toHaveValue(prefix + data.usernameSuffix);
  656 | 
  657 |   // Pasted text takes a different path from physical keypress filtering.
  658 |   const pastedUsername = prefix + data.usernameSuffix + ' ' + data.caseSeed.toString(36);
  659 |   await username.fill(pastedUsername);
  660 |   await expect(username).toHaveValue(pastedUsername);
  661 |   const longUsername = prefix + data.usernameSuffix.padEnd(255 - prefix.length, 'a');
  662 |   await username.fill(longUsername);
  663 |   await expect(username).toHaveValue(longUsername);
  664 |   await info.attach('worker-input-boundaries.json', {
  665 |     body: Buffer.from(JSON.stringify({
  666 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  667 |       malformedEmail, prefixLength: prefix.length, longUsernameLength: longUsername.length,
  668 |       typedSpaceRejected: true, pastedSpaceRetained: true,
  669 |     }, null, 2)),
  670 |     contentType: 'application/json',
  671 |   });
  672 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  673 | });
  674 | 
  675 | for (const invalid of ['email without at sign', 'whitespace email', 'username prefix only']) {
  676 |   test('SCA-WORKER-09 rejects ' + invalid + ' on Save', async ({ page }, info) => {
  677 |     const data = generatedSaveData(info, 'SCA-WORKER-09-' + invalid);
  678 |     await openAddWorker(page);
  679 |     const writes = recordWorkerWrites(page);
  680 |     await fillSaveForm(page, data, undefined, undefined, invalid === 'username prefix only');
  681 |     if (invalid === 'email without at sign') {
  682 |       await page.getByPlaceholder('E-mail Address').fill(data.usernameSuffix + '.invalid');
  683 |     } else if (invalid === 'whitespace email') {
  684 |       await page.getByPlaceholder('E-mail Address').fill('   ');
  685 |     }
  686 |     const expected = invalid === 'email without at sign' ? 'Email Invalid!'
  687 |       : invalid === 'whitespace email' ? 'Email Invalid!' : 'Username Invalid!';
  688 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  689 |     let uiFeedback = '';
  690 |     try {
  691 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
  692 |       await expect(dialog).toBeVisible();
  693 |       uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  694 |     } finally {
  695 |       await clearSavePassword(page);
  696 |     }
  697 |     await expect(dialog).toContainText(expected);
  698 |     await expect(page).toHaveURL(/\/add_worker$/);
  699 |     expect(writes, 'Invalid input must not call a Worker write API').toEqual([]);
  700 |     await info.attach('worker-invalid-input-result.json', {
  701 |       body: Buffer.from(JSON.stringify({ invalid, uiFeedback, workerWrites: writes })),
  702 |       contentType: 'application/json',
  703 |     });
  704 |   });
  705 | }
  706 | 
  707 | test('SCA-WORKER-10 Mobile Number filters typed non-digits', async ({ page }, info) => {
  708 |   const data = generatedData(info, 'SCA-WORKER-10');
  709 |   await openAddWorker(page);
  710 |   const mobile = page.getByPlaceholder('Mobile Number');
  711 |   const digits = data.mobile.slice(0, 6);
  712 |   const invalidCharacter = ['a', '!', '#'][data.caseSeed % 3];
  713 |   const mixedText = data.mobile.slice(0, 2) + invalidCharacter + data.mobile.slice(2, 4);
  714 |   await mobile.focus();
  715 |   await page.keyboard.type(digits);
  716 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  717 |   await page.keyboard.type(invalidCharacter);
  718 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  719 |   await mobile.fill('');
  720 |   await mobile.focus();
  721 |   await page.keyboard.insertText(mixedText);
  722 |   const inserted = await mobile.inputValue();
  723 |   await info.attach('mobile-input-observation.json', {
  724 |     body: Buffer.from(JSON.stringify({
  725 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  726 |       generatedDigits: digits, controlledInsertedText: mixedText, retainedAfterInsert: inserted,
  727 |       htmlName: await mobile.getAttribute('name'),
  728 |     }, null, 2)),
  729 |     contentType: 'application/json',
  730 |   });
  731 |   await expect(page).toHaveURL(/\/add_worker$/);
```