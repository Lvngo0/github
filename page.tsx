import CodeBlock from "./components/CodeBlock";
import Quiz from "./components/Quiz";

export default function Home() {
  return (
    <>
      <header className="hero">
        <h1>🐍 파이썬 함수, 쉽게 이해하기</h1>
        <p>초보자를 위한 함수 입문: 정의 · 매개변수 · 반환값 · swap · 디폴트 매개변수</p>
      </header>

      <nav>
        <a href="#s1">함수란?</a>
        <a href="#s2">매개변수와 반환값</a>
        <a href="#s3">값 교환(swap)</a>
        <a href="#s4">디폴트 매개변수</a>
        <a href="#quiz">퀴즈</a>
      </nav>

      <main>
        <section id="s1">
          <h2>1. 함수란 무엇일까?</h2>
          <p>
            함수는 <b>자주 쓰는 코드에 이름을 붙여 놓은 것</b>이에요. 자판기를 떠올려 보세요.
            돈(입력)을 넣고 버튼을 누르면 음료(출력)가 나오죠? 함수도 똑같이{" "}
            <b>입력 → 처리 → 출력</b>으로 동작합니다.
          </p>
          <CodeBlock
            code={`def say_hello():
    print("안녕하세요!")

say_hello()   # 함수 호출
say_hello()   # 몇 번이든 재사용 가능`}
            output={`# 안녕하세요!
# 안녕하세요!`}
          />
          <ul>
            <li>
              <code>def</code> : &quot;함수를 정의할게!&quot;라는 키워드
            </li>
            <li>
              <code>say_hello</code> : 함수 이름
            </li>
            <li>
              <code>:</code> 뒤에는 <b>들여쓰기(4칸)</b>한 코드가 함수 본문이에요.
            </li>
            <li>
              정의만 해서는 실행되지 않아요. <b>호출(call)</b>해야 실행됩니다.
            </li>
          </ul>
          <div className="tip">
            💡 같은 코드를 여러 번 복사해서 붙여넣고 있다면, 함수로 만들 때가 된 거예요.
          </div>
        </section>

        <section id="s2">
          <h2>2. 매개변수와 반환값</h2>
          <p>
            <b>매개변수(parameter)</b>는 함수에 넘겨주는 재료, <b>반환값(return value)</b>은
            함수가 돌려주는 결과예요.
          </p>
          <CodeBlock
            code={`def add(a, b):      # a, b = 매개변수
    return a + b    # 결과를 돌려줌

result = add(3, 5)  # 3, 5 = 인자(argument)
print(result)`}
            output="# 8"
          />
          <h3>print와 return은 달라요!</h3>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>print</th>
                <th>return</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>역할</td>
                <td>화면에 보여준다</td>
                <td>값을 호출한 곳으로 돌려준다</td>
              </tr>
              <tr>
                <td>변수에 저장</td>
                <td>불가능 (None이 됨)</td>
                <td>가능</td>
              </tr>
              <tr>
                <td>함수 종료</td>
                <td>아니오</td>
                <td>즉시 종료</td>
              </tr>
            </tbody>
          </table>
          <CodeBlock
            code={`def f(x):
    print(x * 2)    # 보여주기만 함

y = f(3)
print(y)`}
            output={`# 6
# None`}
          />
          <div className="tip">
            💡 <code>return</code>이 없는 함수는 자동으로 <code>None</code>을 돌려줘요.
          </div>
        </section>

        <section id="s3">
          <h2>3. 두 값 바꾸기 (swap)</h2>
          <p>
            변수 두 개의 값을 서로 바꾸는 일은 정말 자주 나와요. 다른 언어에서는 임시 변수가
            필요하지만, 파이썬은 한 줄이면 돼요.
          </p>
          <CodeBlock
            code={`# 방법 1: 임시 변수 사용 (모든 언어 공통)
a, b = 1, 2
temp = a
a = b
b = temp

# 방법 2: 파이썬 방식 (튜플 언패킹)
a, b = 1, 2
a, b = b, a
print(a, b)`}
            output="# 2 1"
          />
          <h3>함수로 만들기</h3>
          <CodeBlock
            code={`def swap(a, b):
    return b, a

x, y = swap(10, 20)
print(x, y)`}
            output="# 20 10"
          />
          <div className="tip">
            ⚠️ 함수 안에서 <code>a, b = b, a</code>만 하고 return을 안 하면, 밖의 변수는 안
            바뀌어요. 함수 안의 <code>a</code>, <code>b</code>는 <b>복사본 이름</b>이기
            때문이에요. 그래서 바뀐 값을 <code>return</code>으로 돌려받아야 합니다.
          </div>
        </section>

        <section id="s4">
          <h2>4. 디폴트 매개변수</h2>
          <p>
            매개변수에 <b>기본값</b>을 정해 두면, 호출할 때 값을 안 넣어도 기본값이 쓰여요.
          </p>
          <CodeBlock
            code={`def greet(name="친구"):
    print("안녕, " + name)

greet()          # 기본값 사용
greet("민수")    # 직접 지정`}
            output={`# 안녕, 친구
# 안녕, 민수`}
          />
          <h3>주의할 점</h3>
          <ul>
            <li>
              기본값이 있는 매개변수는 <b>항상 뒤쪽</b>에 둬야 해요.
            </li>
          </ul>
          <CodeBlock
            code={`def ok(a, b=10):      # ✅ 가능
    return a + b

def error(a=10, b):   # ❌ SyntaxError
    return a + b`}
          />
          <ul>
            <li>
              이름으로 지정하는 <b>키워드 인자</b>도 가능해요: <code>ok(1, b=5)</code>
            </li>
          </ul>
        </section>

        <Quiz />
      </main>

      <footer>파이썬 함수 입문 웹앱 · 기말과제</footer>
    </>
  );
}
