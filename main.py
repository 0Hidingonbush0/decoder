def on_forever():
    radio.set_group(9)
    dicti = {"ab": "A",
             "baaa": "B",
             "baba": "C",
             "baa" : "D",
             "a": "E",
             "aaba":"F",
             "bba": "G",
             "aaaa": "H",
             "aa": "I",
             "abbb": "J",
             "bab": "K",
             "abaa": "L",
             "bb" : "M",
             "bbb" : "O",
             "abba" : "P",
             "bbab" : "Q",
             "aba" : "R",
             "aaa" : "S",
             "b": "T",
             "aab" : "U",
             "aaab" : "V",
             "abb" : "W",
             "baab" : "X",
             "babb" : "Y",
             "bbaa" : "Z"} 

    slovo = ""

    def on_received_string(receivedString):
        nonlocal slovo
        slovo += receivedString

    def on_received_number(receivedNumber):
        nonlocal slovo, dicti
        if slovo in dicti:
            None
    radio.on_received_number(on_received_number)
    radio.on_received_string(on_received_string)

basic.forever(on_forever)
