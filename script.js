// Define a helper class for text processing
class WordChecker {
  // Store the original word and a cleaned version
  constructor(word) {
    // original input string
    this.word = word;
    // cleaned will hold the processed string (no spaces, lowercase)
    this.cleaned = "";
  }

  // Remove all whitespace from the original word
  removespaces() {
    // replace sequences of whitespace with empty string
    this.cleaned = this.word.replace(/\s+/g, "");
    // return the cleaned string for chaining or inspection
    return this.cleaned;
  }

  // Convert the cleaned text to lowercase
  makelowercase() {
    // mutate cleaned value to its lowercase form
    this.cleaned = this.cleaned.toLowerCase();
    // return the cleaned lowercase string
    return this.cleaned;
  }

  // Reverse the cleaned string character-by-character
  reverse() {
    // initialize accumulator for reversed text
    var backwards = "";
    // iterate backwards over the cleaned string
    for (var i = this.cleaned.length - 1; i >= 0; i--) {
      // append each character in reverse order
      backwards += this.cleaned[i];
    }
    // return the reversed string
    return backwards;
  }
}

// Palindrome class extends WordChecker to perform palindrome checks
class Palindrome extends WordChecker {
  // Initialize palindrome-specific state
  constructor(word) {
    // call parent constructor to set `word`
    super(word);
    // boolean flag indicating palindrome status
    this.ispalindrome = false;
  }

  // Run processing steps and compare to determine palindrome status
  check() {
    // remove spaces from the original input
    this.removespaces();
    // convert the cleaned string to lowercase
    this.makelowercase();
    // get the reversed version of the cleaned text
    var reversed = this.reverse();
    // compare cleaned and reversed strings for equality
    if (this.cleaned === reversed) {
      // set flag true if they match
      this.ispalindrome = true;
    } else {
      // otherwise set flag false
      this.ispalindrome = false;
    }
    // return the boolean result
    return this.ispalindrome;
  }

  // Return a user-friendly message based on the check result
  showresult() {
    // if palindrome, include positive message
    if (this.ispalindrome === true) {
      return this.word + " is a palindrome.";
    } else {
      // otherwise include negative message
      return this.word + " is not a palindrome.";
    }
  }
}

// Form submit handler: validate input, run check, update DOM
function checkword(event) {
  // prevent default form submission behavior (page reload)
  event.preventDefault();
  // read value from input element with id `userinput`
  var input = document.getElementById("userinput").value;
  // reference to the output container
  var output = document.getElementById("output");

  // validate input: non-empty required
  if (input === "" || input === null) {
    // instruct the user to enter a word
    output.innerText = "Please enter a word!";
    // apply error styling
    output.className = "error";
    // return false to indicate handled event
    return false;
  }
  
  // create Palindrome instance for the provided input
  var myword = new Palindrome(input);
  // run the check and capture boolean result
  var result = myword.check();
  // prepare the message for display
  var message = myword.showresult();
  // if palindrome, set appropriate HTML and class
  if (result === true) {
    output.innerHTML = message;
    // NOTE: class should not include a dot prefix here
    output.className = ".palindrome";
  } else {
    // non-palindrome message and class
    output.innerHTML = message;
    output.className = "not-palindrome";
  }
  // return false to prevent default form submission behavior
  return false;
}

// Reset form and clear output area
function tryagain() {
  // get the form by id and reset its fields
  var form = document.getElementById("myform");
  form.reset();
  // clear the output element content and class
  var output = document.getElementById("result");
  output.innerHTML = "";
  output.className = "";
}
