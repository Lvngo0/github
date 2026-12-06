type Props = {
  code: string;
  output?: string;
};

export default function CodeBlock({ code, output }: Props) {
  return (
    <pre>
      <code>
        {code}
        {output ? (
          <>
            {"\n"}
            <span className="out">{output}</span>
          </>
        ) : null}
      </code>
    </pre>
  );
}
