import { useQuery } from "@tanstack/react-query";
import { Typography } from "@wanteddev/wds";

import { membersQueries } from "@/shared/entities/members/membersQueries";

const SOCIAL_SCIENCE_MEMBER_NAME = "이예담";

function HomeCollegeLabel() {
  const { data: member } = useQuery(membersQueries.me());
  if (!member) {
    return null;
  }

  return (
    <Typography
      color="semantic.label.alternative"
      variant="label1"
      weight="medium"
    >
      {member.name === SOCIAL_SCIENCE_MEMBER_NAME
        ? "사회과학대학"
        : "소프트웨어융합대학"}
    </Typography>
  );
}

export default HomeCollegeLabel;
