"use client";

import { useEffect, useMemo } from "react";
import { CMS_STORAGE_KEYS, defaultCmsData } from "@/data/default-cms";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { addItem, deleteItem, updateItem } from "@/utils/localStorage";
import type { TeamMember } from "@/types/cms";

type TeamMemberRecord = Omit<TeamMember, "id" | "isActive"> &
  Partial<Pick<TeamMember, "id" | "isActive">>;

function normalizeTeamMember(member: TeamMemberRecord): TeamMember {
  return {
    ...member,
    id: member.id ?? "",
    name: member.name,
    role: member.role,
    bio: member.bio,
    image: member.image,
    isActive: member.isActive !== false,
  };
}

export function useTeam() {
  const [team, setTeam] = useLocalStorage<TeamMember[]>(
    CMS_STORAGE_KEYS.team,
    defaultCmsData.team,
  );
  const normalizedTeam = useMemo(
    () => team.map((member) => normalizeTeamMember(member as TeamMemberRecord)),
    [team],
  );

  useEffect(() => {
    const existingIds = new Set(normalizedTeam.map((member) => member.id));
    const missingSeedMembers = defaultCmsData.team.filter(
      (member) => !existingIds.has(member.id),
    );
    const hasLegacyTeamMembers = team.some((member) => member.isActive === undefined);

    if (!missingSeedMembers.length && !hasLegacyTeamMembers) {
      return;
    }

    setTeam((current) => {
      const currentIds = new Set(current.map((member) => member.id));
      const merged = current.map((member) =>
        normalizeTeamMember(member as TeamMemberRecord),
      );

      missingSeedMembers.forEach((member) => {
        if (!currentIds.has(member.id)) {
          merged.push(normalizeTeamMember(member));
        }
      });

      return merged;
    });
  }, [normalizedTeam, setTeam, team]);

  return {
    team: normalizedTeam,
    setTeam,
    addMember: (item: Omit<TeamMember, "id"> | TeamMember) => {
      const nextItem = normalizeTeamMember(
        addItem<TeamMember>(CMS_STORAGE_KEYS.team, normalizeTeamMember(item as TeamMemberRecord), "team"),
      );
      setTeam((current) => [...current.map((member) => normalizeTeamMember(member as TeamMemberRecord)), nextItem]);
      return nextItem;
    },
    updateMember: (id: string, updatedItem: Partial<TeamMember>) => {
      const nextItem = updateItem<TeamMember>(CMS_STORAGE_KEYS.team, id, updatedItem);
      setTeam((current) =>
        current.map((item) =>
          normalizeTeamMember(
            item.id === id
              ? ({ ...item, ...updatedItem } as TeamMemberRecord)
              : (item as TeamMemberRecord),
          ),
        ),
      );
      return nextItem ? normalizeTeamMember(nextItem as TeamMemberRecord) : null;
    },
    deleteMember: (id: string) => {
      deleteItem<TeamMember>(CMS_STORAGE_KEYS.team, id);
      setTeam((current) => current.filter((item) => item.id !== id));
    },
  };
}
