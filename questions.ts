export type Question = {
  q: string;
  code: string | null;
  opts: string[];
  ans: number; // index of correct option (0-based)
  exp: string;
};

export const QUESTIONS: Question[] = [
  {
    q: "파이썬에서 함수를 올바르게 정의한 것은?",
    code: null,
    opts: ["function add(a, b):", "def add(a, b):", "define add(a, b)", "func add(a, b):"],
    ans: 1,
    exp: "파이썬은 def 키워드로 함수를 정의하고, 끝에 콜론(:)을 붙입니다.",
  },
  {
    q: "다음 코드의 출력 결과는?",
    code: "def f(x):\n    return x * 2\n\nprint(f(3))",
    opts: ["3", "f(3)", "6", "None"],
    ans: 2,
    exp: "f(3)은 3*2=6을 반환하고, print가 그 값을 출력합니다.",
  },
  {
    q: "다음 코드의 출력 결과는?",
    code: "a, b = 1, 2\na, b = b, a\nprint(a, b)",
    opts: ["2 1", "1 2", "2 2", "1 1"],
    ans: 0,
    exp: "a, b = b, a 는 두 값을 한 번에 교환합니다. 그래서 a=2, b=1이 됩니다.",
  },
  {
    q: "다음 코드를 실행했을 때 출력되는 것은?",
    code: 'def greet(name="친구"):\n    print("안녕, " + name)\n\ngreet()',
    opts: ["오류 발생", "안녕, name", "안녕,", "안녕, 친구"],
    ans: 3,
    exp: '인자를 주지 않으면 디폴트 값 "친구"가 사용됩니다.',
  },
  {
    q: "다음 코드의 마지막 줄 출력 결과는?",
    code: "def f(x):\n    print(x * 2)\n\ny = f(3)\nprint(y)",
    opts: ["6", "None", "3", "오류 발생"],
    ans: 1,
    exp: "f는 print만 하고 return이 없어서 None을 반환합니다. 그래서 y는 None이에요.",
  },
];
