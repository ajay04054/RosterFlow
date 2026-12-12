
import json

from flask import Flask, jsonify, request
from flask_cors import CORS
from database import get_db_connection, create_tables

app = Flask(__name__)
CORS(app)

create_tables()


@app.route('/')
def home():
    return jsonify({
        "message": "RosterFlow Backend is running successfully!"
    })


# EMPLOYEE APIs

@app.route('/api/employees', methods=['GET'])
def get_employees():
    connection = get_db_connection()
    employees = connection.execute(
        "SELECT * FROM employees"
    ).fetchall()
    connection.close()

    return jsonify([dict(employee) for employee in employees])


@app.route('/api/employees', methods=['POST'])
def add_employee():
    data = request.get_json()
    required_fields = ['id', 'name', 'brand', 'process', 'pod', 'podLead']

    if not data or any(not data.get(field) for field in required_fields):
        return jsonify({"error": "All employee fields are required"}), 400

    connection = get_db_connection()

    try:
        connection.execute("""
            INSERT INTO employees
            (id, name, brand, process, pod, pod_lead)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            data['id'], data['name'], data['brand'],
            data['process'], data['pod'], data['podLead']
        ))

        connection.commit()
        return jsonify({"message": "Employee added successfully"}), 201

    except Exception:
        return jsonify({"error": "Employee ID already exists"}), 409

    finally:
        connection.close()


@app.route('/api/employees/<employee_id>', methods=['PUT'])
def update_employee(employee_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "Employee data is required"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        UPDATE employees
        SET name = ?, brand = ?, process = ?, pod = ?, pod_lead = ?
        WHERE id = ?
    """, (
        data['name'], data['brand'], data['process'],
        data['pod'], data['podLead'], employee_id
    ))

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Employee not found"}), 404

    return jsonify({"message": "Employee updated successfully"})


@app.route('/api/employees/<employee_id>', methods=['DELETE'])
def delete_employee(employee_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM employees WHERE id = ?",
        (employee_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Employee not found"}), 404

    return jsonify({"message": "Employee deleted successfully"})


# BRAND APIs

@app.route('/api/brands', methods=['GET'])
def get_brands():
    connection = get_db_connection()
    brands = connection.execute(
        "SELECT * FROM brands ORDER BY id"
    ).fetchall()
    connection.close()

    return jsonify([dict(brand) for brand in brands])


@app.route('/api/brands', methods=['POST'])
def add_brand():
    data = request.get_json()

    if not data or not data.get('name', '').strip():
        return jsonify({"error": "Brand name is required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "INSERT INTO brands (name) VALUES (?)",
            (data['name'].strip(),)
        )
        connection.commit()

        new_brand = connection.execute(
            "SELECT * FROM brands WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

        return jsonify(dict(new_brand)), 201

    except Exception:
        return jsonify({"error": "This brand already exists"}), 409

    finally:
        connection.close()


@app.route('/api/brands/<int:brand_id>', methods=['PUT'])
def update_brand(brand_id):
    data = request.get_json()

    if not data or not data.get('name', '').strip():
        return jsonify({"error": "Brand name is required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "UPDATE brands SET name = ? WHERE id = ?",
            (data['name'].strip(), brand_id)
        )
        connection.commit()

        if cursor.rowcount == 0:
            return jsonify({"error": "Brand not found"}), 404

        return jsonify({"message": "Brand updated successfully"})

    except Exception:
        return jsonify({"error": "This brand name already exists"}), 409

    finally:
        connection.close()


@app.route('/api/brands/<int:brand_id>', methods=['DELETE'])
def delete_brand(brand_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM brands WHERE id = ?",
        (brand_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Brand not found"}), 404

    return jsonify({"message": "Brand deleted successfully"})


# PROCESS APIs

@app.route('/api/processes', methods=['GET'])
def get_processes():
    connection = get_db_connection()
    processes = connection.execute(
        "SELECT * FROM processes ORDER BY id"
    ).fetchall()
    connection.close()

    return jsonify([dict(process) for process in processes])


@app.route('/api/processes', methods=['POST'])
def add_process():
    data = request.get_json()

    if not data or not data.get('name', '').strip():
        return jsonify({"error": "Process name is required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "INSERT INTO processes (name) VALUES (?)",
            (data['name'].strip(),)
        )
        connection.commit()

        new_process = connection.execute(
            "SELECT * FROM processes WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

        return jsonify(dict(new_process)), 201

    except Exception:
        return jsonify({"error": "This process already exists"}), 409

    finally:
        connection.close()


@app.route('/api/processes/<int:process_id>', methods=['PUT'])
def update_process(process_id):
    data = request.get_json()

    if not data or not data.get('name', '').strip():
        return jsonify({"error": "Process name is required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "UPDATE processes SET name = ? WHERE id = ?",
            (data['name'].strip(), process_id)
        )
        connection.commit()

        if cursor.rowcount == 0:
            return jsonify({"error": "Process not found"}), 404

        return jsonify({"message": "Process updated successfully"})

    except Exception:
        return jsonify({"error": "This process already exists"}), 409

    finally:
        connection.close()


@app.route('/api/processes/<int:process_id>', methods=['DELETE'])
def delete_process(process_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM processes WHERE id = ?",
        (process_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Process not found"}), 404

    return jsonify({"message": "Process deleted successfully"})


# POD APIs

@app.route('/api/pods', methods=['GET'])
def get_pods():
    connection = get_db_connection()
    pods = connection.execute(
        "SELECT * FROM pods ORDER BY id"
    ).fetchall()
    connection.close()

    return jsonify([dict(pod) for pod in pods])


@app.route('/api/pods', methods=['POST'])
def add_pod():
    data = request.get_json()

    if (
        not data
        or not data.get('name', '').strip()
        or not data.get('podLead', '').strip()
    ):
        return jsonify({"error": "Pod name and pod lead are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "INSERT INTO pods (name, pod_lead) VALUES (?, ?)",
            (data['name'].strip(), data['podLead'].strip())
        )
        connection.commit()

        new_pod = connection.execute(
            "SELECT * FROM pods WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

        return jsonify(dict(new_pod)), 201

    except Exception:
        return jsonify({"error": "This pod already exists"}), 409

    finally:
        connection.close()


@app.route('/api/pods/<int:pod_id>', methods=['PUT'])
def update_pod(pod_id):
    data = request.get_json()

    if (
        not data
        or not data.get('name', '').strip()
        or not data.get('podLead', '').strip()
    ):
        return jsonify({"error": "Pod name and pod lead are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            "UPDATE pods SET name = ?, pod_lead = ? WHERE id = ?",
            (data['name'].strip(), data['podLead'].strip(), pod_id)
        )
        connection.commit()

        if cursor.rowcount == 0:
            return jsonify({"error": "Pod not found"}), 404

        updated_pod = connection.execute(
            "SELECT * FROM pods WHERE id = ?",
            (pod_id,)
        ).fetchone()

        return jsonify(dict(updated_pod))

    except Exception:
        return jsonify({"error": "This pod name already exists"}), 409

    finally:
        connection.close()


@app.route('/api/pods/<int:pod_id>', methods=['DELETE'])
def delete_pod(pod_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM pods WHERE id = ?",
        (pod_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Pod not found"}), 404

    return jsonify({"message": "Pod deleted successfully"})


# LEAVE APIs

@app.route('/api/leaves', methods=['GET'])
def get_leaves():
    connection = get_db_connection()

    leaves = connection.execute(
        "SELECT * FROM leaves ORDER BY id"
    ).fetchall()

    connection.close()

    return jsonify([dict(leave) for leave in leaves])


@app.route('/api/leaves', methods=['POST'])
def add_leave():
    data = request.get_json()

    required_fields = [
        'employeeName',
        'leaveType',
        'fromDate',
        'toDate'
    ]

    if not data or any(not data.get(field) for field in required_fields):
        return jsonify({"error": "All leave fields are required"}), 400

    if data['fromDate'] > data['toDate']:
        return jsonify({"error": "From date cannot be after to date"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        INSERT INTO leaves
        (employee_name, leave_type, from_date, to_date, status)
        VALUES (?, ?, ?, ?, ?)
    """, (
        data['employeeName'].strip(),
        data['leaveType'].strip(),
        data['fromDate'],
        data['toDate'],
        data.get('status', 'Pending')
    ))

    connection.commit()

    new_leave = connection.execute(
        "SELECT * FROM leaves WHERE id = ?",
        (cursor.lastrowid,)
    ).fetchone()

    connection.close()

    return jsonify(dict(new_leave)), 201


@app.route('/api/leaves/<int:leave_id>', methods=['PUT'])
def update_leave(leave_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "Leave data is required"}), 400

    required_fields = [
        'employeeName',
        'leaveType',
        'fromDate',
        'toDate',
        'status'
    ]

    if any(field not in data for field in required_fields):
        return jsonify({"error": "All leave fields are required"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        UPDATE leaves
        SET employee_name = ?,
            leave_type = ?,
            from_date = ?,
            to_date = ?,
            status = ?
        WHERE id = ?
    """, (
        data['employeeName'],
        data['leaveType'],
        data['fromDate'],
        data['toDate'],
        data['status'],
        leave_id
    ))

    connection.commit()

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "Leave record not found"}), 404

    updated_leave = connection.execute(
        "SELECT * FROM leaves WHERE id = ?",
        (leave_id,)
    ).fetchone()

    connection.close()

    return jsonify(dict(updated_leave))


@app.route('/api/leaves/<int:leave_id>', methods=['DELETE'])
def delete_leave(leave_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM leaves WHERE id = ?",
        (leave_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Leave record not found"}), 404

    return jsonify({"message": "Leave record deleted successfully"})


# EMPLOYEE AVAILABILITY APIs

@app.route('/api/availability', methods=['GET'])
def get_availability():
    connection = get_db_connection()

    records = connection.execute(
        "SELECT * FROM availability ORDER BY id"
    ).fetchall()

    connection.close()

    return jsonify([dict(record) for record in records])


@app.route('/api/availability', methods=['POST'])
def add_availability():
    data = request.get_json()

    if (
        not data
        or not data.get('employeeId')
        or not data.get('employeeName')
        or not data.get('weeklyOff')
    ):
        return jsonify({"error": "All availability fields are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO availability
            (employee_id, employee_name, weekly_off)
            VALUES (?, ?, ?)
        """, (
            data['employeeId'],
            data['employeeName'],
            data['weeklyOff']
        ))

        connection.commit()

        new_record = connection.execute(
            "SELECT * FROM availability WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

        return jsonify(dict(new_record)), 201

    except Exception:
        return jsonify({"error": "Availability already exists for this employee"}), 409

    finally:
        connection.close()


@app.route('/api/availability/<employee_id>', methods=['PUT'])
def update_availability(employee_id):
    data = request.get_json()

    if not data or not data.get('weeklyOff'):
        return jsonify({"error": "Weekly off is required"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        UPDATE availability
        SET weekly_off = ?
        WHERE employee_id = ?
    """, (data['weeklyOff'], employee_id))

    connection.commit()

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "Availability record not found"}), 404

    updated_record = connection.execute(
        "SELECT * FROM availability WHERE employee_id = ?",
        (employee_id,)
    ).fetchone()

    connection.close()

    return jsonify(dict(updated_record))


@app.route('/api/availability/<employee_id>', methods=['DELETE'])
def delete_availability(employee_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM availability WHERE employee_id = ?",
        (employee_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Availability record not found"}), 404

    return jsonify({"message": "Availability deleted successfully"})


# WORKING CALENDAR APIs

@app.route('/api/working-calendars', methods=['GET'])
def get_working_calendars():
    connection = get_db_connection()

    calendars = connection.execute(
        "SELECT * FROM working_calendars ORDER BY id"
    ).fetchall()

    connection.close()

    result = []

    for calendar in calendars:
        result.append({
            "brandName": calendar["brand_name"],
            "workingDays": json.loads(calendar["working_days"]),
            "weeklyOffs": json.loads(calendar["weekly_offs"]),
            "holidays": json.loads(calendar["holidays"])
        })

    return jsonify(result)


@app.route('/api/working-calendars', methods=['POST'])
def add_working_calendar():
    data = request.get_json()

    if not data or not data.get('brandName'):
        return jsonify({"error": "Brand name is required"}), 400

    required_fields = ['workingDays', 'weeklyOffs', 'holidays']

    if any(field not in data for field in required_fields):
        return jsonify({"error": "Calendar data is incomplete"}), 400

    connection = get_db_connection()

    try:
        connection.execute("""
            INSERT INTO working_calendars
            (brand_name, working_days, weekly_offs, holidays)
            VALUES (?, ?, ?, ?)
        """, (
            data['brandName'],
            json.dumps(data['workingDays']),
            json.dumps(data['weeklyOffs']),
            json.dumps(data['holidays'])
        ))

        connection.commit()

        return jsonify({
            "message": "Working calendar added successfully"
        }), 201

    except Exception:
        return jsonify({
            "error": "Working calendar already exists for this brand"
        }), 409

    finally:
        connection.close()


@app.route('/api/working-calendars/<brand_name>', methods=['PUT'])
def update_working_calendar(brand_name):
    data = request.get_json()

    if not data:
        return jsonify({"error": "Calendar data is required"}), 400

    required_fields = ['workingDays', 'weeklyOffs', 'holidays']

    if any(field not in data for field in required_fields):
        return jsonify({"error": "Calendar data is incomplete"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        UPDATE working_calendars
        SET working_days = ?,
            weekly_offs = ?,
            holidays = ?
        WHERE brand_name = ?
    """, (
        json.dumps(data['workingDays']),
        json.dumps(data['weeklyOffs']),
        json.dumps(data['holidays']),
        brand_name
    ))

    connection.commit()

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "Working calendar not found"}), 404

    connection.close()

    return jsonify({"message": "Working calendar updated successfully"})


@app.route('/api/working-calendars/<brand_name>', methods=['DELETE'])
def delete_working_calendar(brand_name):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM working_calendars WHERE brand_name = ?",
        (brand_name,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Working calendar not found"}), 404

    return jsonify({"message": "Working calendar deleted successfully"})
# SHIFT MANAGEMENT APIs

@app.route('/api/shifts', methods=['GET'])
def get_shifts():
    connection = get_db_connection()

    shifts = connection.execute(
        "SELECT * FROM shifts ORDER BY id"
    ).fetchall()

    connection.close()

    return jsonify([
        {
            "id": shift["id"],
            "name": shift["name"],
            "startTime": shift["start_time"],
            "endTime": shift["end_time"]
        }
        for shift in shifts
    ])


@app.route('/api/shifts', methods=['POST'])
def add_shift():
    data = request.get_json()

    name = data.get('name', '').strip()
    start_time = data.get('startTime')
    end_time = data.get('endTime')

    if not name or not start_time or not end_time:
        return jsonify({"error": "All shift details are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO shifts (name, start_time, end_time)
            VALUES (?, ?, ?)
        """, (name, start_time, end_time))

        connection.commit()
        shift_id = cursor.lastrowid
        connection.close()

        return jsonify({
            "message": "Shift added successfully",
            "id": shift_id
        }), 201

    except Exception as error:
        connection.close()
        return jsonify({"error": str(error)}), 409


@app.route('/api/shifts/<int:shift_id>', methods=['PUT'])
def update_shift(shift_id):
    data = request.get_json()

    name = data.get('name', '').strip()
    start_time = data.get('startTime')
    end_time = data.get('endTime')

    if not name or not start_time or not end_time:
        return jsonify({"error": "All shift details are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute("""
            UPDATE shifts
            SET name = ?, start_time = ?, end_time = ?
            WHERE id = ?
        """, (name, start_time, end_time, shift_id))

        connection.commit()
        connection.close()

        if cursor.rowcount == 0:
            return jsonify({"error": "Shift not found"}), 404

        return jsonify({"message": "Shift updated successfully"})

    except Exception as error:
        connection.close()
        return jsonify({"error": str(error)}), 409


@app.route('/api/shifts/<int:shift_id>', methods=['DELETE'])
def delete_shift(shift_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM shifts WHERE id = ?",
        (shift_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Shift not found"}), 404

    return jsonify({"message": "Shift deleted successfully"})

# ROSTER SCHEDULING APIs

@app.route('/api/rosters', methods=['GET'])
def get_rosters():
    connection = get_db_connection()

    rosters = connection.execute("""
        SELECT * FROM rosters
        ORDER BY roster_date, id
    """).fetchall()

    connection.close()

    return jsonify([
        {
            "id": roster["id"],
            "employeeId": roster["employee_id"],
            "employeeName": roster["employee_name"],
            "brand": roster["brand"],
            "process": roster["process"],
            "pod": roster["pod"],
            "shiftId": roster["shift_id"],
            "shiftName": roster["shift_name"],
            "startTime": roster["start_time"],
            "endTime": roster["end_time"],
            "date": roster["roster_date"]
        }
        for roster in rosters
    ])


@app.route('/api/rosters', methods=['POST'])
def add_roster():
    data = request.get_json()

    required_fields = [
        'employeeId', 'employeeName', 'shiftId',
        'shiftName', 'startTime', 'endTime', 'date'
    ]

    if any(data.get(field) is None or data.get(field) == '' for field in required_fields):
        return jsonify({"error": "Required roster details are missing"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        INSERT INTO rosters (
            employee_id, employee_name, brand, process, pod,
            shift_id, shift_name, start_time, end_time, roster_date
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        str(data['employeeId']),
        data['employeeName'],
        data.get('brand', ''),
        data.get('process', ''),
        data.get('pod', ''),
        data['shiftId'],
        data['shiftName'],
        data['startTime'],
        data['endTime'],
        data['date']
    ))

    connection.commit()
    roster_id = cursor.lastrowid
    connection.close()

    return jsonify({
        "message": "Roster assignment added successfully",
        "id": roster_id
    }), 201


@app.route('/api/rosters/<int:roster_id>', methods=['DELETE'])
def delete_roster(roster_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM rosters WHERE id = ?",
        (roster_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Roster assignment not found"}), 404

    return jsonify({"message": "Roster assignment deleted successfully"})

# START BACKEND


# COVERAGE MANAGEMENT APIs

@app.route('/api/coverage-rules', methods=['GET'])
def get_coverage_rules():
    connection = get_db_connection()

    rules = connection.execute("""
        SELECT
            coverage_rules.id,
            coverage_rules.process,
            coverage_rules.shift_id,
            shifts.name AS shift_name,
            coverage_rules.minimum_employees
        FROM coverage_rules
        LEFT JOIN shifts
        ON coverage_rules.shift_id = shifts.id
        ORDER BY coverage_rules.id
    """).fetchall()

    connection.close()

    return jsonify([
        {
            "id": rule["id"],
            "process": rule["process"],
            "shiftId": rule["shift_id"],
            "shiftName": rule["shift_name"] or "",
            "minimumEmployees": rule["minimum_employees"]
        }
        for rule in rules
    ])


@app.route('/api/coverage-rules', methods=['POST'])
def add_coverage_rule():
    data = request.get_json()

    process = data.get('process', '').strip()
    shift_id = data.get('shiftId')
    minimum_employees = data.get('minimumEmployees')

    if not process or not shift_id or not minimum_employees:
        return jsonify({"error": "All fields are required"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO coverage_rules
            (process, shift_id, minimum_employees)
            VALUES (?, ?, ?)
        """, (process, shift_id, minimum_employees))

        connection.commit()
        rule_id = cursor.lastrowid
        connection.close()

        return jsonify({
            "message": "Coverage rule added successfully",
            "id": rule_id
        }), 201

    except Exception as error:
        connection.close()
        return jsonify({"error": str(error)}), 409


@app.route('/api/coverage-rules/<int:rule_id>', methods=['DELETE'])
def delete_coverage_rule(rule_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "DELETE FROM coverage_rules WHERE id = ?",
        (rule_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Coverage rule not found"}), 404

    return jsonify({"message": "Coverage rule deleted successfully"})


if __name__ == '__main__':
    app.run(debug=True, port=5000)
