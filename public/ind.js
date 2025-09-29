
var loadScriptAsync = function(uri){
    return new Promise((resolve, reject) => {
      //this is to ignore the existence of requirejs amd
      var savedexports, savedmodule;
      if (typeof exports !== 'undefined') savedexports = exports;
      else exports = {}
      if (typeof module !== 'undefined') savedmodule = module;
      else module = {}
  
      var tag = document.createElement('script');
      tag.src = uri;
      tag.async = true;
      tag.onload = () => {
          exports = savedexports;
          module = savedmodule;
          resolve();
      };
    var firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  });
  };
  