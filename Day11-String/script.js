// Q1: Reverse a string

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log("Q1:", reverseString("javascript")); // tpircsavaj


// Q2: Check if a string is palindrome

function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return str.toLowerCase() === reversed.toLowerCase();
}

console.log("Q2:", isPalindrome("racecar")); // true
console.log("Q2:", isPalindrome("hello"));   // false


// Q3: Count vowels and consonants
function countVowelsAndConsonants(str) {
  let vowels = "aeiou";
  let vCount = 0;
  let cCount = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();
    if (ch >= "a" && ch <= "z") {
      if (vowels.includes(ch)) {
        vCount++;
      } else {
        cCount++;
      }
    }
  }

  return { vowels: vCount, consonants: cCount };
}

console.log("Q3:", countVowelsAndConsonants("hello world"));


// Q4: Capitalize the first letter of each word
function capitalizeWords(str) {
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (word.length > 0) {
      words[i] = word[0].toUpperCase() + word.slice(1).toLowerCase();
    }
  }
  return words.join(" ");
}

console.log("Q4:", capitalizeWords("learn javascript strings"));


// Q5: Find the longest word in a sentence
function findLongestWord(sentence) {
  let words = sentence.split(" ");
  let longest = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}

console.log("Q5:", findLongestWord("Antigravity gives awesome coding experience"));


// Q6: Remove duplicate characters from a string
function removeDuplicates(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (!result.includes(ch)) {
      result += ch;
    }
  }
  return result;
}

console.log("Q6:", removeDuplicates("programming")); // progamin


// Q7: Count occurrences of a specific character
function countChar(str, target) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i].toLowerCase() === target.toLowerCase()) {
      count++;
    }
  }
  return count;
}

console.log("Q7:", countChar("banana", "a")); // 3


// Q8: Truncate string if it exceeds max length
function truncate(str, limit) {
  if (str.length <= limit) {
    return str;
  }
  return str.slice(0, limit) + "...";
}

console.log("Q8:", truncate("JavaScript is very popular", 10)); // JavaScrip...


// Q9: Check if string contains only digits
function isOnlyDigits(str) {
  if (str.length === 0) return false;

  for (let i = 0; i < str.length; i++) {
    if (str[i] < "0" || str[i] > "9") {
      return false;
    }
  }
  return true;
}

console.log("Q9:", isOnlyDigits("12345")); // true
console.log("Q9:", isOnlyDigits("12a45")); // false


// Q10: Mask all characters except the last 4
function maskString(str) {
  if (str.length <= 4) return str;

  let masked = "";
  for (let i = 0; i < str.length - 4; i++) {
    masked += "*";
  }
  return masked + str.slice(-4);
}

console.log("Q10:", maskString("9876543210")); // ******3210


// Q11: Reverse words in a sentence
function reverseWords(sentence) {
  let words = sentence.split(" ");
  let reversed = [];

  for (let i = words.length - 1; i >= 0; i--) {
    if (words[i] !== "") {
      reversed.push(words[i]);
    }
  }
  return reversed.join(" ");
}

console.log("Q11:", reverseWords("  the sky   is blue  ")); // blue is sky the


// Q12: Check if two strings are anagrams
function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;

  let sorted1 = str1.toLowerCase().split("").sort().join("");
  let sorted2 = str2.toLowerCase().split("").sort().join("");

  return sorted1 === sorted2;
}

console.log("Q12:", isAnagram("listen", "silent")); // true
console.log("Q12:", isAnagram("hello", "world"));   // false


// Q13: Count frequency of each character
function charFrequency(str) {
  let freq = {};

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (freq[ch]) {
      freq[ch] += 1;
    } else {
      freq[ch] = 1;
    }
  }
  return freq;
}

console.log("Q13:", charFrequency("javascript"));


// Q14: Find first non-repeating character
function firstUniqueChar(str) {
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (str.indexOf(ch) === str.lastIndexOf(ch)) {
      return ch;
    }
  }
  return null;
}

console.log("Q14:", firstUniqueChar("swiss")); // w


// Q15: String compression (e.g. "aabcccccaaa" -> "a2b1c5a3")
function compress(str) {
  if (str.length === 0) return "";

  let result = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += str[i] + count;
      count = 1;
    }
  }
  return result;
}

console.log("Q15:", compress("aabcccccaaa")); // a2b1c5a3


// Q16: Convert string to camelCase
function toCamelCase(str) {
  let words = str.split(" ");
  let result = words[0].toLowerCase();

  for (let i = 1; i < words.length; i++) {
    let word = words[i];
    if (word.length > 0) {
      result += word[0].toUpperCase() + word.slice(1).toLowerCase();
    }
  }
  return result;
}

console.log("Q16:", toCamelCase("user first name")); // userFirstName


// Q17: Check if string is rotation of another string
function isRotation(s1, s2) {
  if (s1.length !== s2.length) return false;
  let combined = s1 + s1;
  return combined.includes(s2);
}

console.log("Q17:", isRotation("hello", "llohe")); // true
console.log("Q17:", isRotation("hello", "world")); // false


// Q18: Custom trim function (removes spaces from start and end)
function customTrim(str) {
  let start = 0;
  let end = str.length - 1;

  while (start <= end && str[start] === " ") {
    start++;
  }
  while (end >= start && str[end] === " ") {
    end--;
  }

  return str.slice(start, end + 1);
}

console.log("Q18:", `"${customTrim("   hello world   ")}"`); // "hello world"


// Q19: Find all substrings of a string
function getSubstrings(str) {
  let result = [];

  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      result.push(str.slice(i, j));
    }
  }
  return result;
}

console.log("Q19:", getSubstrings("cat")); // ['c', 'ca', 'cat', 'a', 'at', 't']


// Q20: Basic email validation
function isValidEmail(email) {
  if (!email.includes("@") || !email.includes(".")) {
    return false;
  }

  let atIndex = email.indexOf("@");
  let dotIndex = email.lastIndexOf(".");

  if (atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < email.length - 1) {
    return true;
  }
  return false;
}

console.log("Q20:", isValidEmail("user@example.com")); // true
console.log("Q20:", isValidEmail("invalid-email"));    // false


// Q21: Check if a string is a Pangram (contains every letter from a-z)
function isPangram(str) {
  let lower = str.toLowerCase();
  for (let ch = "a".charCodeAt(0); ch <= "z".charCodeAt(0); ch++) {
    let letter = String.fromCharCode(ch);
    if (!lower.includes(letter)) {
      return false;
    }
  }
  return true;
}

console.log("Q21:", isPangram("The quick brown fox jumps over the lazy dog")); // true
console.log("Q21:", isPangram("Hello world"));                                 // false


// Q22: Find the longest common prefix among an array of strings
function longestCommonPrefix(strs) {
  if (strs.length === 0) return "";

  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, prefix.length - 1);
      if (prefix === "") return "";
    }
  }
  return prefix;
}

console.log("Q22:", longestCommonPrefix(["flower", "flow", "flight"])); // fl
console.log("Q22:", longestCommonPrefix(["dog", "racecar", "car"]));    // ""


// Q23: Find the most frequent (maximum occurring) character
function maxOccurringChar(str) {
  let freq = {};
  let maxChar = "";
  let maxCount = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    freq[ch] = (freq[ch] || 0) + 1;

    if (freq[ch] > maxCount) {
      maxCount = freq[ch];
      maxChar = ch;
    }
  }
  return maxChar;
}

console.log("Q23:", maxOccurringChar("javascript")); // a
console.log("Q23:", maxOccurringChar("success"));    // s


// Q24: Check if a string is a subsequence of another string
function isSubsequence(str1, str2) {
  let p1 = 0;
  let p2 = 0;

  while (p1 < str1.length && p2 < str2.length) {
    if (str1[p1] === str2[p2]) {
      p1++;
    }
    p2++;
  }

  return p1 === str1.length;
}

console.log("Q24:", isSubsequence("abc", "ahbgdc")); // true
console.log("Q24:", isSubsequence("axc", "ahbgdc")); // false


// Q25: Check for balanced parentheses / brackets

function isValidParentheses(str) {
  let stack = [];
  let map = {
    ")": "(",
    "}": "{",
    "]": "["
  };

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === "(" || ch === "{" || ch === "[") {
      stack.push(ch);
    } else if (ch === ")" || ch === "}" || ch === "]") {
      if (stack.length === 0 || stack.pop() !== map[ch]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log("Q25:", isValidParentheses("({[]})")); // true
console.log("Q25:", isValidParentheses("(]"));     // false


// Q26: Find the longest palindromic substring
function longestPalindromicSubstring(str) {
  let longest = "";

  function expandAroundCenter(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      left--;
      right++;
    }
    return str.slice(left + 1, right);
  }

  for (let i = 0; i < str.length; i++) {
    let oddPalindrome = expandAroundCenter(i, i);
    let evenPalindrome = expandAroundCenter(i, i + 1);

    if (oddPalindrome.length > longest.length) {
      longest = oddPalindrome;
    }
    if (evenPalindrome.length > longest.length) {
      longest = evenPalindrome;
    }
  }

  return longest;
}

console.log("Q26:", longestPalindromicSubstring("babad")); // bab


// Q27: Count the number of words in a sentence
function countWords(sentence) {
  if (sentence.trim() === "") return 0;

  let words = sentence.trim().split(/\s+/);
  return words.length;
}

console.log("Q27:", countWords("Learn JavaScript string methods")); // 4
console.log("Q27:", countWords("   hello    world   "));           // 2


// Q28: Find the first repeated character in a string
function firstRepeatedChar(str) {
  let seen = {};

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (seen[ch]) {
      return ch;
    }
    seen[ch] = true;
  }

  return null;
}

console.log("Q28:", firstRepeatedChar("google")); // o
console.log("Q28:", firstRepeatedChar("javascript")); // a


// Q29: Convert a string to kebab-case
function toKebabCase(str) {
  let words = str.trim().split(/\s+/);
  return words.join("-").toLowerCase();
}

console.log("Q29:", toKebabCase("Hello World")); // hello-world
console.log("Q29:", toKebabCase("  JavaScript   String  Methods ")); // javascript-string-methods


// Q30: Convert a string to snake_case
function toSnakeCase(str) {
  let words = str
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_\-\s]+/g, " ")
    .split(" ")
    .filter((word) => word.length > 0);

  return words.join("_").toLowerCase();
}

console.log("Q30:", toSnakeCase("Hello World")); // hello_world
console.log("Q30:", toSnakeCase("JavaScript String Methods")); // java_script_string_methods


// Q31: Remove duplicate characters while preserving their order
function removeDuplicateChars(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (!result.includes(str[i])) {
      result += str[i];
    }
  }

  return result;
}

console.log("Q31:", removeDuplicateChars("programming")); // progamin
console.log("Q31:", removeDuplicateChars("javascript")); // javscript


// Q32: Find the length of the longest substring without repeating characters
function lengthOfLongestUniqueSubstring(str) {
  let lastSeen = new Map();
  let start = 0;
  let maxLength = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= start) {
      start = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, i);
    maxLength = Math.max(maxLength, i - start + 1);
  }

  return maxLength;
}

console.log("Q32:", lengthOfLongestUniqueSubstring("abcabcbb")); // 3
console.log("Q32:", lengthOfLongestUniqueSubstring("bbbbb"));    // 1


// Q33: Check if two strings are isomorphic
function areIsomorphic(str1, str2) {
  if (str1.length !== str2.length) return false;

  let forward = new Map();
  let reverse = new Map();

  for (let i = 0; i < str1.length; i++) {
    let ch1 = str1[i];
    let ch2 = str2[i];

    if (
      (forward.has(ch1) && forward.get(ch1) !== ch2) ||
      (reverse.has(ch2) && reverse.get(ch2) !== ch1)
    ) {
      return false;
    }

    forward.set(ch1, ch2);
    reverse.set(ch2, ch1);
  }

  return true;
}

console.log("Q33:", areIsomorphic("egg", "add"));     // true
console.log("Q33:", areIsomorphic("foo", "bar"));     // false
console.log("Q33:", areIsomorphic("paper", "title")); // true


// Q34: Count occurrences of a substring, including overlapping matches
function countSubstringOccurrences(str, substring) {
  if (substring.length === 0) return 0;

  let count = 0;
  let index = 0;

  while ((index = str.indexOf(substring, index)) !== -1) {
    count++;
    index++;
  }

  return count;
}

console.log("Q34:", countSubstringOccurrences("banana", "ana")); // 2
console.log("Q34:", countSubstringOccurrences("hello", "ll"));   // 1


// Q35: Check if one string is a rotation of another
function isStringRotation(str1, str2) {
  if (str1.length !== str2.length) return false;

  return (str1 + str1).includes(str2);
}

console.log("Q35:", isStringRotation("rotation", "tionrota")); // true
console.log("Q35:", isStringRotation("hello", "lohel"));       // true
console.log("Q35:", isStringRotation("hello", "world"));       // false


// Q36: Check if two strings are anagrams
function areAnagrams(str1, str2) {
  let normalized1 = str1.toLowerCase().replace(/\s/g, "");
  let normalized2 = str2.toLowerCase().replace(/\s/g, "");

  if (normalized1.length !== normalized2.length) return false;

  let charCounts = new Map();

  for (let i = 0; i < normalized1.length; i++) {
    let ch = normalized1[i];
    charCounts.set(ch, (charCounts.get(ch) || 0) + 1);
  }

  for (let i = 0; i < normalized2.length; i++) {
    let ch = normalized2[i];
    if (!charCounts.has(ch)) return false;

    charCounts.set(ch, charCounts.get(ch) - 1);
    if (charCounts.get(ch) === 0) {
      charCounts.delete(ch);
    }
  }

  return charCounts.size === 0;
}

console.log("Q36:", areAnagrams("listen", "silent")); // true
console.log("Q36:", areAnagrams("Dormitory", "Dirty room")); // true
console.log("Q36:", areAnagrams("hello", "world")); // false


// Q37: Remove all vowels from a string
function removeVowels(str) {
  let vowels = "aeiou";
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (!vowels.includes(ch.toLowerCase())) {
      result += ch;
    }
  }

  return result;
}

console.log("Q37:", removeVowels("JavaScript")); // JvScrpt
console.log("Q37:", removeVowels("Hello World")); // Hll Wrld


// Q38: Remove duplicate characters from a string
function removeDuplicateCharacters(str) {
  let seen = new Set();
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (!seen.has(ch)) {
      seen.add(ch);
      result += ch;
    }
  }

  return result;
}

console.log("Q38:", removeDuplicateCharacters("programming")); // progamin
console.log("Q38:", removeDuplicateCharacters("javascript")); // javscript


// Q39: Reverse only the letters in a string while keeping symbols in place
function reverseOnlyLetters(str) {
  let chars = str.split("");
  let left = 0;
  let right = chars.length - 1;

  function isLetter(ch) {
    return (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z");
  }

  while (left < right) {
    if (!isLetter(chars[left])) {
      left++;
    } else if (!isLetter(chars[right])) {
      right--;
    } else {
      let temp = chars[left];
      chars[left] = chars[right];
      chars[right] = temp;
      left++;
      right--;
    }
  }

  return chars.join("");
}

console.log("Q39:", reverseOnlyLetters("ab-cd")); // dc-ba
console.log("Q39:", reverseOnlyLetters("a-bC-dEf-ghIj")); // j-Ih-gfE-dCba


// Q40: Check if a string contains every letter from a to z
function isPangram(str) {
  let letters = new Set();

  for (let ch of str.toLowerCase()) {
    if (ch >= "a" && ch <= "z") {
      letters.add(ch);
    }
  }

  return letters.size === 26;
}

console.log("Q40:", isPangram("The quick brown fox jumps over the lazy dog")); // true
console.log("Q40:", isPangram("Hello world")); // false


// Q41: Reverse each word in a sentence while preserving word order
function reverseEachWord(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log("Q41:", reverseEachWord("JavaScript is fun")); // tpircSavaJ si nuf
console.log("Q41:", reverseEachWord("hello  world")); // olleh  dlrow


// Q42: Compress a string by counting consecutive characters
function compressString(str) {
  if (str.length === 0) return "";

  let compressed = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (i < str.length && str[i] === str[i - 1]) {
      count++;
    } else {
      compressed += str[i - 1] + count;
      count = 1;
    }
  }

  return compressed;
}

console.log("Q42:", compressString("aaabbc")); // a3b2c1
console.log("Q42:", compressString("abcc")); // a1b1c2


// Q43: Implement a singly linked list
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(value) {
    const newNode = new ListNode(value);

    if (this.head === null) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;
    }

    this.size++;
  }

  prepend(value) {
    const newNode = new ListNode(value);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  delete(value) {
    if (this.head === null) return false;

    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      return true;
    }

    let current = this.head;
    while (current.next !== null && current.next.value !== value) {
      current = current.next;
    }

    if (current.next === null) return false;

    current.next = current.next.next;
    this.size--;
    return true;
  }

  contains(value) {
    let current = this.head;

    while (current !== null) {
      if (current.value === value) return true;
      current = current.next;
    }

    return false;
  }

  toArray() {
    const values = [];
    let current = this.head;

    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }

    return values;
  }
}

const linkedList = new LinkedList();
linkedList.append(10);
linkedList.append(20);
linkedList.prepend(5);
linkedList.delete(20);

console.log("Q43:", linkedList.toArray()); // [5, 10]
console.log("Q43:", linkedList.contains(10)); // true
console.log("Q43:", linkedList.size); // 2


// Q44: Find the longest common substring between two strings
function longestCommonSubstring(str1, str2) {
  let previous = new Array(str2.length + 1).fill(0);
  let longest = "";
  let longestLength = 0;

  for (let i = 1; i <= str1.length; i++) {
    let current = new Array(str2.length + 1).fill(0);

    for (let j = 1; j <= str2.length; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        current[j] = previous[j - 1] + 1;

        if (current[j] > longestLength) {
          longestLength = current[j];
          longest = str1.slice(i - longestLength, i);
        }
      }
    }

    previous = current;
  }

  return longest;
}

console.log("Q44:", longestCommonSubstring("GeeksforGeeks", "GeeksQuiz")); // Geeks
console.log("Q44:", longestCommonSubstring("abcdef", "xyz")); // ""
console.log("Q44:", longestCommonSubstring("banana", "ananas")); // anana


// Q45: Find a pattern in a string using Knuth-Morris-Pratt
function findSubstringKMP(text, pattern) {
  if (pattern.length === 0) return 0;

  const lps = new Array(pattern.length).fill(0);
  let prefixLength = 0;

  for (let i = 1; i < pattern.length;) {
    if (pattern[i] === pattern[prefixLength]) {
      lps[i] = prefixLength + 1;
      prefixLength++;
      i++;
    } else if (prefixLength > 0) {
      prefixLength = lps[prefixLength - 1];
    } else {
      i++;
    }
  }

  let textIndex = 0;
  let patternIndex = 0;

  while (textIndex < text.length) {
    if (text[textIndex] === pattern[patternIndex]) {
      textIndex++;
      patternIndex++;
      if (patternIndex === pattern.length) return textIndex - patternIndex;
    } else if (patternIndex > 0) {
      patternIndex = lps[patternIndex - 1];
    } else {
      textIndex++;
    }
  }

  return -1;
}

console.log("Q45:", findSubstringKMP("abxabcabcaby", "abcaby")); // 6
console.log("Q45:", findSubstringKMP("aaaaab", "aaab")); // 2
console.log("Q45:", findSubstringKMP("javascript", "python")); // -1


// Q46: Remove every adjacent pair of equal characters until the string is stable
const question46 = "Write a JavaScript function that repeatedly removes adjacent pairs of equal characters.";

function removeAdjacentPairs(str) {
  const stack = [];

  for (const char of str) {
    if (stack.length > 0 && stack[stack.length - 1] === char) {
      stack.pop();
    } else {
      stack.push(char);
    }
  }

  return stack.join("");
}

console.log("Q46:", question46);
console.log("Q46:", removeAdjacentPairs("abba")); // ""
console.log("Q46:", removeAdjacentPairs("aabbcc")); // ""
console.log("Q46:", removeAdjacentPairs("abccba")); // ""
