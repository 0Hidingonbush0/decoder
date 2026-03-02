basic.forever(function on_forever() {
    radio.setGroup(9)
    let dicti = {
        "ab" : "A",
        "baaa" : "B",
        "baba" : "C",
        "baa" : "D",
        "a" : "E",
        "aaba" : "F",
        "bba" : "G",
        "aaaa" : "H",
        "aa" : "I",
        "abbb" : "J",
        "bab" : "K",
        "abaa" : "L",
        "bb" : "M",
        "bbb" : "O",
        "abba" : "P",
        "bbab" : "Q",
        "aba" : "R",
        "aaa" : "S",
        "b" : "T",
        "aab" : "U",
        "aaab" : "V",
        "abb" : "W",
        "baab" : "X",
        "babb" : "Y",
        "bbaa" : "Z",
    }
    
    let slovo = ""
    radio.onReceivedNumber(function on_received_number(receivedNumber: number) {
        
        if (dicti.indexOf(slovo) >= 0) {
            null
        }
        
    })
    radio.onReceivedString(function on_received_string(receivedString: string) {
        
        slovo += receivedString
    })
})
