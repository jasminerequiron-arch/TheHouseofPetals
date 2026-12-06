       >>SOURCE FORMAT FREE
identification division.
program-id. order-processor.

environment division.
input-output section.
file-control.
    select request-file assign to dynamic request-file-path
        organization is line sequential
        file status is request-file-status.

data division.
file section.
fd request-file.
01 request-line pic x(8192).

working-storage section.
01 end-of-input pic x value "N".
01 has-error pic x value "N".
01 order-seen pic x value "N".
01 request-file-path pic x(1024).
01 request-file-status pic xx.
01 record-type pic x(16).
01 record-subtype pic x(16).
01 error-code pic x(24).
01 error-message pic x(160).
01 order-name-base64 pic x(1024).
01 order-phone-base64 pic x(128).
01 order-email-base64 pic x(1024).
01 order-address-base64 pic x(2048).
01 order-city-base64 pic x(512).
01 order-zone pic x(24).
01 order-date-text pic x(8).
01 order-date-number pic 9(8).
01 today-number pic 9(8).
01 payment-code pic x(24).
01 item-kind pic x(16).
01 product-id pic x(40).
01 custom-type pic x(16).
01 quantity-text pic x(4).
01 quantity pic 9(4) comp-5.
01 available-text pic x(5).
01 available-stock pic 9(5) comp-5.
01 remaining-stock pic 9(5) comp-5.
01 price-text pic x(8).
01 flowers-text pic x(2).
01 flower-count pic 9(2) comp-5.
01 stem-subtotal-text pic x(8).
01 stem-subtotal pic 9(8) comp-5.
01 color-count-text pic x(1).
01 color-count pic 9 comp-5.
01 color-one-base64 pic x(128).
01 color-two-base64 pic x(128).
01 color-three-base64 pic x(128).
01 wrapper-base64 pic x(128).
01 ribbon-base64 pic x(128).
01 message-base64 pic x(1024).
01 instructions-base64 pic x(2048).
01 unit-price pic 9(8) comp-5.
01 line-total pic 9(10) comp-5.
01 subtotal pic 9(10) comp-5 value 0.
01 delivery-fee pic 9(8) comp-5 value 0.
01 order-total pic 9(10) comp-5 value 0.
01 item-count pic 99 comp-5 value 0.
01 stock-count pic 99 comp-5 value 0.
01 stock-index pic 99 comp-5 value 0.
01 table-index pic 99 comp-5 value 0.
01 setup-fee pic 9(8) comp-5 value 250.
01 output-subtotal pic 9(10).
01 output-delivery pic 9(8).
01 output-total pic 9(10).
01 output-stock pic 9(5).
01 stock-table.
   05 stock-entry occurs 20 times.
      10 stock-id pic x(40).
      10 stock-remaining pic 9(5) comp-5.

procedure division.
main.
    accept request-file-path from environment "PETAL_HOUSE_COBOL_INPUT"
    if request-file-path = spaces
        display "ERROR|protocol|Order input is missing."
        move 1 to return-code
        goback
    end-if

    open input request-file
    if request-file-status not = "00"
        display "ERROR|protocol|Order input could not be opened."
        move 1 to return-code
        goback
    end-if

    perform until end-of-input = "Y" or has-error = "Y"
        read request-file
            at end
                move "Y" to end-of-input
            not at end
                perform process-line
        end-read
    end-perform
    close request-file

    if has-error = "Y"
        display "ERROR|" function trim(error-code) "|" function trim(error-message)
        move 1 to return-code
        goback
    end-if

    if order-seen not = "Y" or item-count = 0
        display "ERROR|validation|Order details and at least one item are required."
        move 1 to return-code
        goback
    end-if

    perform varying stock-index from 1 by 1 until stock-index > stock-count
        move stock-remaining(stock-index) to output-stock
        display "STOCK|" function trim(stock-id(stock-index)) "|" output-stock
    end-perform

    evaluate order-zone
                when "PASIG_CITY"
            move 120 to delivery-fee
        when "NEARBY_CITIES"
            move 170 to delivery-fee
        when "OTHER_METRO_MANILA"
            move 200 to delivery-fee
        when other
            display "ERROR|validation|Choose a valid delivery area."
            move 1 to return-code
            goback
    end-evaluate

    compute order-total = subtotal + delivery-fee
    move subtotal to output-subtotal
    move delivery-fee to output-delivery
    move order-total to output-total
    display "OK|" output-subtotal "|" output-delivery "|" output-total
    move 0 to return-code
    goback.

process-line.
    if request-line = spaces
        exit paragraph
    end-if

    move spaces to record-type record-subtype
    unstring request-line delimited by "|"
        into record-type record-subtype
    end-unstring

    evaluate record-type
        when "ORDER"
            perform process-order
        when "ITEM"
            perform process-item
        when "END"
            move "Y" to end-of-input
        when other
            move "protocol" to error-code
            move "The order request could not be read." to error-message
            move "Y" to has-error
    end-evaluate.

process-order.
    if order-seen = "Y"
        move "validation" to error-code
        move "Only one order is allowed per request." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move spaces to order-name-base64 order-phone-base64 order-email-base64
        order-address-base64 order-city-base64 order-zone order-date-text payment-code
    unstring request-line delimited by "|"
        into record-type order-name-base64 order-phone-base64 order-email-base64
            order-address-base64 order-city-base64 order-zone order-date-text payment-code
    end-unstring

    if order-name-base64 = spaces or order-phone-base64 = spaces
        or order-email-base64 = spaces or order-address-base64 = spaces
        or order-city-base64 = spaces
        move "validation" to error-code
        move "Name, contact, email, address, and city are required." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    if order-date-text is not numeric
        move "validation" to error-code
        move "Choose a valid delivery date." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move order-date-text to order-date-number
    if function test-date-yyyymmdd(order-date-number) not = 0
        move "validation" to error-code
        move "Choose a valid delivery date." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    accept today-number from date yyyymmdd
    if order-date-number <= today-number
        move "validation" to error-code
        move "Delivery date must be in the future." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

        if order-zone not = "PASIG_CITY"
        and order-zone not = "NEARBY_CITIES"
        and order-zone not = "OTHER_METRO_MANILA"
        move "validation" to error-code
        move "Choose a valid delivery area." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    if payment-code not = "GCASH"
        and payment-code not = "BANK_TRANSFER"
        and payment-code not = "CASH_ON_DELIVERY"
        move "validation" to error-code
        move "Choose a valid payment method." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move "Y" to order-seen.

process-item.
    if order-seen not = "Y"
        move "validation" to error-code
        move "Checkout details must be sent before order items." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    if item-count >= 20
        move "validation" to error-code
        move "An order can contain up to 20 line items." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    add 1 to item-count
    if record-subtype = "PRODUCT"
        perform process-product
    else
        if record-subtype = "CUSTOM"
            perform process-custom
        else
            move "validation" to error-code
            move "The order contains an unsupported item type." to error-message
            move "Y" to has-error
        end-if
    end-if.

process-product.
    move spaces to product-id quantity-text available-text
    unstring request-line delimited by "|"
        into record-type item-kind product-id quantity-text available-text price-text
    end-unstring

    if quantity-text is not numeric or available-text is not numeric
        or price-text is not numeric
        move "validation" to error-code
        move "Product quantity is invalid." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move quantity-text to quantity
    move available-text to available-stock
    move price-text to unit-price
    if quantity < 1 or available-stock < 0 or unit-price < 1
        move "validation" to error-code
        move "Product quantity or price is invalid." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move 0 to table-index
    perform varying stock-index from 1 by 1 until stock-index > stock-count
        if stock-id(stock-index) = product-id
            move stock-index to table-index
        end-if
    end-perform

    if table-index = 0
        if stock-count >= 20
            move "validation" to error-code
            move "Too many different products in this order." to error-message
            move "Y" to has-error
            exit paragraph
        end-if
        add 1 to stock-count
        move stock-count to table-index
        move product-id to stock-id(table-index)
        move available-stock to stock-remaining(table-index)
    end-if

    if quantity > stock-remaining(table-index)
        move "stock" to error-code
        move "The requested quantity is above available stock." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    subtract quantity from stock-remaining(table-index)
    compute line-total = unit-price * quantity
    add line-total to subtotal.

process-custom.
    move spaces to custom-type flowers-text quantity-text color-count-text
        stem-subtotal-text
        color-one-base64 color-two-base64 color-three-base64 wrapper-base64
        ribbon-base64 message-base64 instructions-base64
    unstring request-line delimited by "|"
        into record-type item-kind custom-type flowers-text quantity-text stem-subtotal-text
            color-count-text color-one-base64 color-two-base64 color-three-base64 wrapper-base64
            ribbon-base64 message-base64 instructions-base64
    end-unstring

    if flowers-text is not numeric or quantity-text is not numeric
        or stem-subtotal-text is not numeric or color-count-text is not numeric
        move "validation" to error-code
        move "Custom bouquet quantities are invalid." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    move flowers-text to flower-count
    move quantity-text to quantity
    move stem-subtotal-text to stem-subtotal
    move color-count-text to color-count
    if flower-count < 3 or flower-count > 12 or quantity < 1 or stem-subtotal < 1
        or color-count < 1 or color-count > 3 or color-one-base64 = spaces
        or wrapper-base64 = spaces or ribbon-base64 = spaces
        move "validation" to error-code
        move "Custom bouquet choices are incomplete or out of range." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    if custom-type not = "SATIN" and custom-type not = "FUZZY"
        and custom-type not = "MIXED"
        move "validation" to error-code
        move "Choose a valid custom flower material." to error-message
        move "Y" to has-error
        exit paragraph
    end-if

    compute unit-price = setup-fee + stem-subtotal
    compute line-total = unit-price * quantity
    add line-total to subtotal.

end program order-processor.
