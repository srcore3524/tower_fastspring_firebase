
export function loadFastSpring(storefront) {
  return new Promise((resolve, reject) => {

    if (typeof window === 'undefined') {
      reject(new Error('Window is undefined. This function must be run in a browser environment.'));
      return;
    }

    if (window.fastspringData) {
      resolve(window.fastspringData);
      return;
    }

    const existingScript = document.getElementById('fsc-api');
    if (existingScript) {
      existingScript.remove();
    }

    if (!storefront) {
      console.error('FASTSPRING_STOREFRONT environment variable is not set');
      // Instead of rejecting, resolve with null to avoid breaking the app
      resolve(null);
      return;
    }

    const script = document.createElement('script');
    script.id = 'fsc-api';
    script.src = 'https://sbl.onfastspring.com/sbl/1.0.4/fastspring-builder.min.js';
    script.setAttribute('data-storefront', storefront);
    script.setAttribute('data-data-callback', 'fastSpringCallBack');
    script.async = true;

    script.onerror = () => {
      console.error('Failed to load FastSpring script');
      reject(new Error('Failed to load FastSpring script'));
    };

    document.body.appendChild(script);

    window.fastSpringCallBack = function (data) {
      window.fastspringData = data;
      console.log('FastSpring data loaded:', data);
      window.dispatchEvent(new Event('fastspring-ready'));
      resolve(data);
    };

    setTimeout(() => {
      if (!window.fastspringData) {
        console.warn('FastSpring failed to load within timeout period');
        reject(new Error('FastSpring timeout'));
      }
    }, 10000);
  });
}

export function getFastSpringData() {
  if (typeof window === 'undefined') return null;
  return window.fastspringData;
}

export function buyFastSpringProduct(products) {
  
  if(window.fastspringData) {
    var session =
      {
        'reset':true,
        'products' : products,
        'checkout': true
      }
      window.fastspring.builder.push(session);
  }
}