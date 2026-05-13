import { Controller } from "@hotwired/stimulus";
import Swal from "sweetalert2";

export default class extends Controller {
  confirm(event) {
    event.preventDefault();

    Swal.fire({
      title: "ยืนยันการลบ?",
      text: "คุณไม่สามารถกู้คืนข้อมูลนี้ได้",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#9ca3af",
      confirmButtonText: "ลบ",
      cancelButtonText: "ยกเลิก",
    }).then((result) => {
      if (result.isConfirmed) {
        this.element.requestSubmit();
      }
    });
  }
}
