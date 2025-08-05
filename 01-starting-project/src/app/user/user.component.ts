import { Component, computed, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  protected selectedUser = signal(DUMMY_USERS[randomIndex]);

  // FOR SIGNAL STATE
  getImagePath = computed(() => 'assets/users/' + this.selectedUser().avatar);

  // get getImagePath() { THIS IS USED WHEN STATE IS NOT SIGNAL
  //   return 'assets/users/' + this.selectedUser.avatar;
  // }

  onSelectUser() {
    const index = Math.floor(Math.random() * DUMMY_USERS.length);
    this.selectedUser.set(DUMMY_USERS[index]);
  }
}
