(module
  (memory (export "memory") 1)
  
  ;; Main validation function
  (func (export "validate") (param $ptr i32) (param $len i32) (result i32)
    (local $i i32)
    (local $sum i32)
    (local $hasUpper i32)
    (local $hasLower i32)
    (local $hasDigit i32)
    (local $hasSpecial i32)
    (local $char i32)
    
    ;; Initialize
    (set_local $i (i32.const 0))
    (set_local $sum (i32.const 0))
    (set_local $hasUpper (i32.const 0))
    (set_local $hasLower (i32.const 0))
    (set_local $hasDigit (i32.const 0))
    (set_local $hasSpecial (i32.const 0))
    
    ;; Check length - minimum 10 characters
    (if (i32.lt_u (get_local $len) (i32.const 10))
      (then (return (i32.const 0)))
    )
    
    ;; Loop through each character
    (block $done
      (loop $loop
        (br_if $done (i32.ge_u (get_local $i) (get_local $len)))
        
        ;; Get character
        (set_local $char (i32.load8_u (i32.add (get_local $ptr) (get_local $i))))
        
        ;; Sum for checksum
        (set_local $sum (i32.add 
          (get_local $sum)
          (i32.mul (get_local $char) (i32.const 31))
        ))
        
        ;; Check uppercase A-Z (65-90)
        (if (i32.and 
          (i32.ge_u (get_local $char) (i32.const 65))
          (i32.le_u (get_local $char) (i32.const 90))
        )
        (then (set_local $hasUpper (i32.const 1))))
        
        ;; Check lowercase a-z (97-122)
        (if (i32.and 
          (i32.ge_u (get_local $char) (i32.const 97))
          (i32.le_u (get_local $char) (i32.const 122))
        )
        (then (set_local $hasLower (i32.const 1))))
        
        ;; Check digit 0-9 (48-57)
        (if (i32.and 
          (i32.ge_u (get_local $char) (i32.const 48))
          (i32.le_u (get_local $char) (i32.const 57))
        )
        (then (set_local $hasDigit (i32.const 1))))
        
        ;; Check special character (not alphanumeric)
        (if (i32.eqz (i32.or
          (i32.and 
            (i32.ge_u (get_local $char) (i32.const 48))
            (i32.le_u (get_local $char) (i32.const 57))
          )
          (i32.or
            (i32.and 
              (i32.ge_u (get_local $char) (i32.const 65))
              (i32.le_u (get_local $char) (i32.const 90))
            )
            (i32.and 
              (i32.ge_u (get_local $char) (i32.const 97))
              (i32.le_u (get_local $char) (i32.const 122))
            )
          )
        ))
        (then (set_local $hasSpecial (i32.const 1))))
        
        (set_local $i (i32.add (get_local $i) (i32.const 1)))
        (br $loop)
      )
    )
    
    ;; Calculate checksum
    (set_local $sum (i32.rem_u (get_local $sum) (i32.const 1000000)))
    
    ;; All conditions must be true
    (if (i32.eqz (i32.and
      (get_local $hasUpper)
      (i32.and
        (get_local $hasLower)
        (i32.and
          (get_local $hasDigit)
          (i32.and
            (get_local $hasSpecial)
            (i32.eq (get_local $sum) (i32.const 123456))
          )
        )
      )
    ))
    (then
      (return (i32.const 0))
    ))
    
    ;; First character must be uppercase
    (if (i32.eqz (i32.and
      (i32.ge_u (i32.load8_u (get_local $ptr)) (i32.const 65))
      (i32.le_u (i32.load8_u (get_local $ptr)) (i32.const 90))
    ))
    (then
      (return (i32.const 0))
    ))
    
    ;; Last character must be digit
    (set_local $i (i32.sub (get_local $len) (i32.const 1)))
    (if (i32.eqz (i32.and
      (i32.ge_u (i32.load8_u (i32.add (get_local $ptr) (get_local $i))) (i32.const 48))
      (i32.le_u (i32.load8_u (i32.add (get_local $ptr) (get_local $i))) (i32.const 57))
    ))
    (then
      (return (i32.const 0))
    ))
    
    ;; Count uppercase letters (need at least 2)
    (local $upperCount i32)
    (set_local $upperCount (i32.const 0))
    (set_local $i (i32.const 0))
    (block $done2
      (loop $loop2
        (br_if $done2 (i32.ge_u (get_local $i) (get_local $len)))
        (set_local $char (i32.load8_u (i32.add (get_local $ptr) (get_local $i))))
        (if (i32.and 
          (i32.ge_u (get_local $char) (i32.const 65))
          (i32.le_u (get_local $char) (i32.const 90))
        )
        (then
          (set_local $upperCount (i32.add (get_local $upperCount) (i32.const 1)))
        ))
        (set_local $i (i32.add (get_local $i) (i32.const 1)))
        (br $loop2)
      )
    )
    (if (i32.lt_u (get_local $upperCount) (i32.const 2))
      (then
        (return (i32.const 0))
      )
    )
    
    ;; Count digits (need at least 2)
    (local $digitCount i32)
    (set_local $digitCount (i32.const 0))
    (set_local $i (i32.const 0))
    (block $done3
      (loop $loop3
        (br_if $done3 (i32.ge_u (get_local $i) (get_local $len)))
        (set_local $char (i32.load8_u (i32.add (get_local $ptr) (get_local $i))))
        (if (i32.and 
          (i32.ge_u (get_local $char) (i32.const 48))
          (i32.le_u (get_local $char) (i32.const 57))
        )
        (then
          (set_local $digitCount (i32.add (get_local $digitCount) (i32.const 1)))
        ))
        (set_local $i (i32.add (get_local $i) (i32.const 1)))
        (br $loop3)
      )
    )
    (if (i32.lt_u (get_local $digitCount) (i32.const 2))
      (then
        (return (i32.const 0))
      )
    )
    
    ;; All validations passed
    (i32.const 1)
  )
)