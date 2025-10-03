/**
 * PLACEHOLDER: Epson ePOS-Print SDK
 *
 * This is a placeholder file. You MUST replace this with the actual Epson ePOS-Print SDK file.
 *
 * To obtain the real SDK:
 * 1. Download the Epson ePOS-Print SDK from Epson's official website
 * 2. Extract the SDK package
 * 3. Locate the epos-print-X.X.X.js file (or similar)
 * 4. Copy it to this location: public/epson/epos.js
 *
 * The real SDK typically includes:
 * - window.epson namespace
 * - ePOSDevice class
 * - ePOSBuilder or printer control methods
 *
 * Without the real SDK, the application will show an error when attempting to connect.
 *
 * Official Epson ePOS SDK Resources:
 * https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678
 */

(function() {
  console.warn('⚠️ PLACEHOLDER Epson ePOS SDK loaded - Replace with real SDK file!');
  console.warn('Download from: https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678');

  // Minimal mock structure for development/testing without real printer
  window.epson = {
    ePOSDevice: function() {
      this.DEVICE_TYPE_PRINTER = 0;

      this.connect = function(host, port, callback) {
        console.warn('Mock ePOS: connect called', { host, port });
        setTimeout(() => {
          console.error('Cannot connect - using placeholder SDK. Replace public/epson/epos.js with real Epson SDK.');
          callback('ERROR_PLACEHOLDER_SDK');
        }, 500);
      };

      this.disconnect = function() {
        console.warn('Mock ePOS: disconnect called');
      };

      this.createDevice = function(name, type, options, callback) {
        console.warn('Mock ePOS: createDevice called', { name, type, options });
        callback(null, 'ERROR_PLACEHOLDER_SDK');
      };
    }
  };

  console.info('To use real printer functionality, replace this file with the actual Epson ePOS SDK.');
})();
