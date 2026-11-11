const mouthOutline = '#f7ad58';
const mouthFill = '#402331';
const tongueFill = '#f57b9b';
const tongueEdge = '#ba4267';

function tongue(outline, detail = '') {
  return `<g class="avi-tongue" data-motion>
    <path d="${outline}" fill="${tongueFill}" stroke="${tongueEdge}" stroke-width="3" stroke-linejoin="round"/>
    ${detail && `<path d="${detail}" fill="none" stroke="${tongueEdge}" stroke-width="3" stroke-linecap="round" opacity=".76"/>`}
  </g>`;
}

function openMouth(contents, outline = 'M151 219 Q210 205 269 219 Q267 258 237 271 Q210 281 183 271 Q153 258 151 219Z') {
  return `<path d="${outline}" fill="${mouthFill}" stroke="${mouthOutline}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M164 222 Q210 216 256 222" fill="none" stroke="#ffe2aa" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    ${contents}`;
}

const mouths = {
  rest: `<path d="M184 223 Q210 241 236 223" fill="none" stroke="#e9914d" stroke-width="12" stroke-linecap="round"/>
    <path d="M184 222 Q210 239 236 222" fill="none" stroke="${mouthFill}" stroke-width="5" stroke-linecap="round"/>`,
  smile: `<g data-motion>
    <path d="M151 214 Q210 235 269 214 C264 242 242 259 210 259 C178 259 156 242 151 214Z" fill="${mouthFill}" stroke="${mouthOutline}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M155 217 Q210 235 265 217 Q257 232 240 236 Q210 242 180 236 Q163 232 155 217Z" fill="#fffaf2"/>
    <path d="M185 252 Q210 232 235 252 Q210 261 185 252Z" fill="${tongueFill}"/>
  </g>`,
  tube: `<g data-motion>
    <ellipse cx="210" cy="233" rx="34" ry="22" fill="#e38c46"/>
    <path d="M183 228 C184 216 197 215 210 219 C223 215 236 216 237 228 C235 245 225 250 210 250 C195 250 185 245 183 228Z" fill="${mouthOutline}"/>
    <ellipse cx="210" cy="232" rx="15" ry="8" fill="${mouthFill}"/>
    <path d="M192 224 Q198 219 205 222" fill="none" stroke="#ffd998" stroke-width="3" stroke-linecap="round"/>
  </g>`,
  fence: `<g data-motion>
    <path d="M153 219 Q210 205 267 219 Q275 235 255 243 Q210 253 165 243 Q145 235 153 219Z" fill="#fffaf2" stroke="${mouthOutline}" stroke-width="8"/>
    <path d="M154 231 Q210 237 266 231" fill="none" stroke="#ba8584" stroke-width="2.5"/>
    <path d="M176 216 L178 243 M193 214 L194 246 M210 213 V247 M227 214 L226 246 M244 216 L242 243" fill="none" stroke="#d5b6ae" stroke-width="1.7"/>
  </g>`,
  elephant: `<g data-motion>
    <path d="M190 217 Q210 210 230 217 Q236 228 228 246 Q222 263 219 266 Q210 273 201 266 Q198 263 192 246 Q184 228 190 217Z" fill="#e08c47"/>
    <path d="M196 217 Q210 215 224 217 Q230 227 222 249 Q219 258 218 263 Q210 269 202 263 Q201 258 198 249 Q190 227 196 217Z" fill="${mouthOutline}"/>
    <ellipse cx="210" cy="255" rx="8" ry="10" fill="${mouthFill}"/>
    <path d="M198 222 Q196 229 201 237" fill="none" stroke="#ffda96" stroke-width="3" stroke-linecap="round"/>
  </g>`,
  clock: openMouth(tongue('M183 259 Q176 249 185 241 Q200 236 235 234 C250 233 256 245 243 252 Q220 265 193 263 Q186 263 183 259Z', 'M195 251 Q219 248 239 242')),
  swing: openMouth(tongue('M193 267 C193 250 198 226 202 216 C205 206 216 206 220 216 C224 226 228 251 227 267 Q210 275 193 267Z', 'M211 262 Q209 239 211 221'), 'M156 216 Q210 201 264 216 Q263 260 235 271 Q210 282 185 271 Q157 260 156 216Z'),
  needle: openMouth(tongue('M191 255 Q190 245 199 242 Q210 240 220 244 Q224 251 220 263 L215 292 Q210 302 205 292 L199 268 Q191 263 191 255Z', 'M211 251 L210 283')),
  cup: openMouth(tongue('M174 239 Q174 228 183 228 Q191 230 193 243 Q210 255 227 243 Q229 230 237 228 Q246 228 246 239 L243 253 Q239 270 210 272 Q181 270 177 253Z', 'M184 240 Q184 253 197 259 Q210 266 223 259 Q236 253 236 240')),
  horse: openMouth(`<path d="M165 220 Q210 210 255 220 Q251 227 243 230 Q210 235 177 230 Q169 227 165 220Z" fill="#fffaf2"/>
    ${tongue('M188 260 Q187 251 194 239 Q198 231 201 225 Q209 218 218 224 Q225 231 228 240 Q235 252 232 260 Q211 271 188 260Z', 'M210 253 Q212 242 211 232')}`),
  jam: openMouth(tongue('M190 261 Q189 245 195 230 Q199 217 207 205 Q215 194 225 197 Q235 199 231 211 Q226 220 222 233 Q218 249 229 261 Q210 273 190 261Z', 'M207 255 Q205 229 222 208')),
};

const duration = {
  smile: 1550,
  tube: 1550,
  fence: 1700,
  elephant: 1700,
  clock: 2500,
  swing: 2500,
  needle: 1750,
  cup: 1800,
  horse: 2000,
  jam: 2450,
};

let nextId = 0;

function illustration(id) {
  return `<svg class="avi-character" aria-hidden="true" viewBox="0 0 420 377" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="avi-body-${id}" x1="0" x2=".85" y2="1">
        <stop stop-color="#63c991"/><stop offset="1" stop-color="#2b9d76"/>
      </linearGradient>
      <linearGradient id="avi-head-${id}" x1=".11" x2=".85" y2="1">
        <stop stop-color="#8ce6a6"/><stop offset="1" stop-color="#45bc83"/>
      </linearGradient>
      <linearGradient id="avi-feathers-${id}" x1="0" x2=".8" y2="1">
        <stop stop-color="#ffdf82"/><stop offset="1" stop-color="#f6a644"/>
      </linearGradient>
      <linearGradient id="avi-face-${id}" x1="0" x2=".25" y2="1">
        <stop stop-color="#fff4ce"/><stop offset="1" stop-color="#ffe9b6"/>
      </linearGradient>
    </defs>

    <ellipse cx="210" cy="351" rx="122" ry="14" fill="#235e48" opacity=".13"/>
    <path d="M138 277 C116 267 90 268 76 281 C85 283 97 292 102 301 C94 304 91 311 91 315 C113 320 136 313 148 303Z" fill="#2d9e75" stroke="#237d5d" stroke-width="5" stroke-linejoin="round"/>
    <path d="M161 324 Q153 331 146 338 Q142 347 150 350 Q156 353 166 348 Q171 353 179 351 Q188 348 184 340 L179 327Z M239 327 L235 340 Q232 349 240 351 Q248 354 254 348 Q264 353 270 350 Q278 347 274 338 Q267 331 259 324Z" fill="url(#avi-feathers-${id})" stroke="#d78544" stroke-width="4" stroke-linejoin="round"/>
    <path d="M148 248 C130 268 124 294 137 316 Q158 344 211 344 Q262 344 283 316 C296 294 290 268 272 248Z" fill="url(#avi-body-${id})" stroke="#287f5f" stroke-width="5"/>
    <path d="M175 274 C151 291 152 316 174 327 Q210 347 246 327 C268 316 269 291 245 274Z" fill="#afe5aa"/>
    <path d="M196 308 Q201 316 206 308 M213 312 Q218 320 223 312 M229 306 Q234 314 239 306" fill="none" stroke="#86cd93" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M141 264 Q116 270 112 290 Q109 302 117 310 Q128 320 144 310 Q157 302 163 284Z" fill="#56bc88" stroke="#2b8f69" stroke-width="5" stroke-linejoin="round"/>
    <path d="M280 267 Q303 272 314 260 Q326 248 330 258 Q334 270 326 282 Q308 309 285 308 Q272 306 264 286Z" fill="#63c993" stroke="#2b8f69" stroke-width="5" stroke-linejoin="round"/>
    <path d="M129 289 Q132 295 136 295 M301 289 Q310 285 313 279" fill="none" stroke="#369c72" stroke-width="3" stroke-linecap="round"/>

    <path d="M186 79 C180 62 167 53 153 51 C155 41 180 40 198 55 C191 38 189 26 192 21 C212 18 230 34 233 54 C247 42 265 43 271 51 C256 56 247 67 245 81Z" fill="url(#avi-feathers-${id})" stroke="#d98845" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M202 31 Q213 35 219 49" fill="none" stroke="#fff0af" stroke-width="4" stroke-linecap="round"/>
    <path d="M210 64 C155 63 106 83 87 125 C75 151 76 165 80 178 C70 182 70 193 80 199 C75 210 83 219 94 219 C101 258 147 285 210 286 C273 285 319 258 326 219 C337 219 345 210 340 199 C350 193 350 182 340 178 C344 165 345 151 333 125 C314 83 265 63 210 64Z" fill="url(#avi-head-${id})" stroke="#2a8a66" stroke-width="5" stroke-linejoin="round"/>
    <path d="M102 127 Q124 87 184 81" fill="none" stroke="#c0f4c3" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M114 183 C104 206 110 234 134 251 C156 268 185 276 210 276 C235 276 264 268 286 251 C310 234 316 206 306 183 C302 147 274 130 246 145 Q229 154 210 171 Q191 154 174 145 C146 130 118 147 114 183Z" fill="url(#avi-face-${id})"/>

    <path d="M128 138 Q143 127 162 131 M258 131 Q277 127 292 138" fill="none" stroke="#267658" stroke-width="5.5" stroke-linecap="round"/>
    <ellipse cx="157" cy="170" rx="29" ry="34" fill="#fffdf2" stroke="#2c865f" stroke-width="3.5"/>
    <ellipse cx="263" cy="170" rx="29" ry="34" fill="#fffdf2" stroke="#2c865f" stroke-width="3.5"/>
    <ellipse cx="162" cy="173" rx="18" ry="24" fill="#213634"/>
    <ellipse cx="258" cy="173" rx="18" ry="24" fill="#213634"/>
    <circle cx="156" cy="164" r="6.4" fill="#fff"/><circle cx="252" cy="164" r="6.4" fill="#fff"/>
    <circle cx="169" cy="181" r="3.2" fill="#bcecd9"/><circle cx="265" cy="181" r="3.2" fill="#bcecd9"/>
    <ellipse cx="123" cy="214" rx="14" ry="8" fill="#f6aa93" opacity=".83"/>
    <ellipse cx="297" cy="214" rx="14" ry="8" fill="#f6aa93" opacity=".83"/>
    <circle cx="130" cy="207" r="2" fill="#ed927a"/><circle cx="290" cy="207" r="2" fill="#ed927a"/>
    <path d="M205 205 Q210 201 215 205" fill="none" stroke="#df9c60" stroke-width="2.5" stroke-linecap="round"/>

    ${Object.entries(mouths).map(([pose, art]) => `<g class="avi-pose" data-avi-pose="${pose}"${pose === 'rest' ? '' : ' hidden'}>${art}</g>`).join('')}
  </svg>`;
}

function wait(milliseconds, signal) {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const timer = setTimeout(finish, milliseconds);
    signal.addEventListener('abort', finish, { once: true });

    function finish() {
      clearTimeout(timer);
      signal.removeEventListener('abort', finish);
      resolve();
    }
  });
}

export function mountCharacter(container) {
  container.innerHTML = illustration(++nextId);
  const svg = container.firstElementChild;
  const poses = Object.fromEntries(Array.from(svg.querySelectorAll('[data-avi-pose]'), (element) => [element.dataset.aviPose, element]));
  let currentPose = poses.rest;
  let demonstration;

  function show(pose) {
    currentPose.setAttribute('hidden', '');
    currentPose = Object.hasOwn(poses, pose) ? poses[pose] : poses.rest;
    currentPose.removeAttribute('hidden');
  }

  return {
    setPose(pose) {
      demonstration?.abort();
      show(pose);
    },

    async animate(exerciseId, { slow = false, signal, onTongueClick } = {}) {
      demonstration?.abort();
      if (signal?.aborted || !Object.hasOwn(duration, exerciseId)) return;

      const demo = new AbortController();
      demonstration = demo;
      const cancel = () => demo.abort();
      signal?.addEventListener('abort', cancel, { once: true });
      const pace = slow ? 1.35 : 1;

      try {
        show('rest');
        await wait(260 * pace, demo.signal);
        if (demo.signal.aborted) return;

        show(exerciseId);
        const length = duration[exerciseId] * pace;
        svg.style.setProperty('--avi-motion-duration', `${length}ms`);
        currentPose.classList.add('avi-demonstrating');
        let elapsed = 0;
        if (exerciseId === 'horse' && onTongueClick) {
          for (const point of [0.34, 0.65, 0.88]) {
            await wait((point - elapsed) * length, demo.signal);
            if (demo.signal.aborted) return;
            onTongueClick();
            elapsed = point;
          }
        }
        await wait((1 - elapsed) * length, demo.signal);
      } finally {
        signal?.removeEventListener('abort', cancel);
        poses[exerciseId].classList.remove('avi-demonstrating');
        if (demonstration === demo) demonstration = undefined;
      }
    },
  };
}
