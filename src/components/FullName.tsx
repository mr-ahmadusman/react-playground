type Props = { firstName: string; lastName: string };

export default function FullName({ firstName, lastName }: Props) {
  return <p className="text-lg">Full Name: {firstName} {lastName}</p>;
}