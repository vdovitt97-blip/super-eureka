function compareLength(str1, str2){
    if(str1.length>str2.length) return 1;
    if(str1.length<str2.length) return -1;
    return 0;
}

function capitalizeFirst(str){
    if(str.length===0) return "";
    return str[0].toUpperCase()+str.slice(1);
}

function countVowels(str){
    let count=0;
    let vowels="aeiouаеєиіїоуюя";
    for(let ch of str.toLowerCase()) if(vowels.includes(ch)) count++;
    return count;
}

function checkSpam(str){
    let spam=["100% безкоштовно","збільшення продажів","тільки сьогодні","не видаляйте","ххх"];
    let s=str.toLowerCase();
    for(let w of spam) if(s.includes(w.toLowerCase())) return true;
    return false;
}

function truncate(str,maxLen){
    if(str.length<=maxLen) return str;
    return str.slice(0,maxLen-3)+"...";
}

function isPalindrome(str){
    let s=str.toLowerCase().replace(/[^a-zа-я0-9]/g,"");
    return s===s.split("").reverse().join("");
}

function countWords(str){
    return str.trim().split(/\s+/).length;
}

function longestWord(str){
    let words=str.trim().split(/\s+/);
    let max="";
    for(let w of words) if(w.length>max.length) max=w;
    return max;
}

function averageWordLength(str){
    let words=str.trim().split(/\s+/);
    let total=0;
    for(let w of words) total+=w.length;
    return total/words.length;
}

function findCharIndexes(str,ch){
    let indexes=[];
    for(let i=0;i<str.length;i++) if(str[i]===ch) indexes.push(i);
    console.log("Індекси: "+indexes.join(", "));
    console.log("Кількість: "+indexes.length);
}
