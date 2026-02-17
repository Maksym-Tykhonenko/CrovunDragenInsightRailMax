import { WebView } from 'react-native-webview';
import { Dimensions, View, } from 'react-native';

const RenDotsaudiLodain = () => {
  const dimensions = Dimensions.get('window');

  const laivoAHTIcode = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        /* From Uiverse.io by coding-masala */ 
        .loading-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 8em;
        }
        .loading-spinner-inner {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loading-spinner-circle {
          width: 1em;
          height: 1em;
          border-radius: 50%;
          background-color: #db9334;
          margin: 0 5px;
          animation: loading-spinner 1s ease-in-out infinite;
        }
        .loading-spinner-circle:nth-child(2) {
          animation-delay: 0.2s;
        }
        .loading-spinner-circle:nth-child(3) {
          animation-delay: 0.4s;
        }
        .loading-spinner-circle:nth-child(4) {
          animation-delay: 0.6s;
        }
        .loading-spinner-circle:nth-child(5) {
          animation-delay: 0.8s;
        }
        @keyframes loading-spinner {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          20% {
            transform: scale(1.5);
            opacity: 0.5;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        html, body {
          height: 100%;
          margin: 0;
          background: transparent;
        }
        body {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background: transparent;
        }
      </style>
    </head>
    <body>
      <div class="loading-spinner">
        <div class="loading-spinner-inner">
          <div class="loading-spinner-circle"></div>
          <div class="loading-spinner-circle"></div>
          <div class="loading-spinner-circle"></div>
          <div class="loading-spinner-circle"></div>
          <div class="loading-spinner-circle"></div>
        </div>
      </div>
    </body>
    </html>
  `;

  return (
    <View style={{
      width: dimensions.width * 0.9,
      alignSelf: 'center',
      height: dimensions.height * 0.1,
      flex: 0,
    }}>
      <WebView
        mediaPlaybackRequiresUserAction={false}
        scalesPageToFit={false}
        allowsInlineMediaPlayback={true}
        scrollEnabled={false}
        bounces={false}
        javaScriptEnabled={true}
        style={{ width: '100%', backgroundColor: 'transparent', height: '100%', }}
        startInLoadingState={false}
        source={{ html: laivoAHTIcode }}
        mixedContentMode="compatibility"
        showsHorizontalScrollIndicator={false}
        domStorageEnabled={true}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default RenDotsaudiLodain;