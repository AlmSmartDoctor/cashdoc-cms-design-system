export default {
  plugins: {
    "@tailwindcss/postcss": {},
    "postcss-rem-to-responsive-pixel": {
      rootValue: 16,
      unitPrecision: 5,
      propList: ["*"],
      selectorBlackList: [],
      replace: true,
      mediaQuery: false,
      minRemValue: 0,
      transformUnit: "px",
      /* 기본값은 node_modules 경로의 CSS를 건너뜁니다. 번들에 넣는
         react-day-picker/style.css도 px로 바꿔야 하므로 비웁니다. */
      exclude: [],
      /* @tailwindcss/postcss가 유틸리티를 만든 뒤, 플러그인 순서대로
         실행합니다. */
      processorStage: "Once",
    },
  },
};
