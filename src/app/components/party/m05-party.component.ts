import { Component } from '@angular/core';
import { MODEL_05_ASSETS } from '../../constants/assets/m05.constant';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { MODEL_05_IDENTITY } from '../../constants/identity/m05.constant';

@Component({
  selector: 'app-m05-party',
  standalone: true,
  templateUrl: './m05-party.component.html',
})
export class M05PartyComponent {
  readonly info = {
    kicker: MODEL_05_INFO.party.kicker,
    title: MODEL_05_INFO.party.title,
    text: MODEL_05_INFO.party.text,
    groups: MODEL_05_INFO.party.groups.map((group, groupIndex) => ({
      label: group.label,
      members: group.members.map((member, memberIndex) => ({
        role: member.role,
        name: MODEL_05_IDENTITY.party.groups[groupIndex].members[memberIndex].name,
        bio: member.bio,
        photo: MODEL_05_ASSETS.partyPhotos[memberIndex],
        photoAlt: member.photoAlt,
      })),
    })),
  };
}
