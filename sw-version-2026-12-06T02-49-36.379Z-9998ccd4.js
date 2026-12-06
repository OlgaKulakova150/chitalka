self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-06T02:49:36.379Z-9998ccd4")
        })